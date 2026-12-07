import assert from "node:assert/strict"
import { spawn } from "node:child_process"
import { mkdtemp, rm } from "node:fs/promises"
import { tmpdir } from "node:os"
import { join } from "node:path"
import { test } from "node:test"
import { compile } from "sass"

const chrome =
  process.env.CHROME_PATH ||
  "/Applications/Google Chrome.app/Contents/MacOS/Google Chrome"

test("long modal headings reflow without hiding the close control", async () => {
  const profile = await mkdtemp(join(tmpdir(), "trilogy-reflow-"))
  const browser = spawn(chrome, [
    "--headless=new",
    "--no-first-run",
    "--disable-gpu",
    "--remote-debugging-port=0",
    `--user-data-dir=${profile}`,
    "about:blank",
  ])
  let socket
  try {
    const endpoint = await new Promise((resolve, reject) => {
      let output = ""
      const timer = setTimeout(
        () => reject(new Error("Chrome did not start")),
        10000
      )
      browser.once("error", reject)
      browser.once("exit", (code) =>
        reject(new Error(`Chrome exited: ${code}`))
      )
      browser.stderr.on("data", (chunk) => {
        output += chunk.toString()
        const match = output.match(/DevTools listening on (ws:\/\/[^\s]+)/)
        if (match) {
          clearTimeout(timer)
          resolve(match[1])
        }
      })
    })
    const target = await (
      await fetch(`http://${new URL(endpoint).host}/json/new?about:blank`, {
        method: "PUT",
      })
    ).json()
    socket = new WebSocket(target.webSocketDebuggerUrl)
    await new Promise((resolve, reject) => {
      socket.addEventListener("open", resolve, { once: true })
      socket.addEventListener("error", reject, { once: true })
    })
    let id = 0
    const pending = new Map()
    socket.addEventListener("message", (event) => {
      const msg = JSON.parse(event.data)
      const request = pending.get(msg.id)
      if (!request) return
      pending.delete(msg.id)
      msg.error
        ? request.reject(new Error(msg.error.message))
        : request.resolve(msg.result)
    })
    const send = (method, params = {}) =>
      new Promise((resolve, reject) => {
        const key = ++id
        pending.set(key, { resolve, reject })
        socket.send(JSON.stringify({ id: key, method, params }))
      })
    const css = compile(
      new URL("../src/trilogy.scss", import.meta.url).pathname
    ).css
    const result = await send("Runtime.evaluate", {
      awaitPromise: true,
      returnByValue: true,
      expression: `(async () => {
      document.head.innerHTML = ${JSON.stringify(`<style>${css}</style>`)};
      const header = document.createElement('div'); header.className = 'modal-header'; header.style.width = '288px';
      header.innerHTML = '<h1 class="title title--size-xxl modal-title"></h1><button class="modal-close" aria-label="Close"><span class="modal-close-icon">×</span></button>';
      document.body.append(header); const heading = header.querySelector('h1'); const close = header.querySelector('button');
      let clicked = false; close.addEventListener('click', () => clicked = true);
      const results = [];
      for (const [text, scale] of [[${JSON.stringify("Un titre très long ".repeat(12))}, 1], [${JSON.stringify("unmotextrêmementlongsansespaces".repeat(8))}, 1], [${JSON.stringify("Long title ".repeat(12))}, 2]]) {
        heading.textContent = text; heading.style.fontSize = (28 * scale) + 'px'; await new Promise(requestAnimationFrame);
        const h = header.getBoundingClientRect(), t = heading.getBoundingClientRect(), c = close.getBoundingClientRect(); close.click();
        results.push({ inside: c.right <= h.right + 0.5 && c.left >= h.left && t.right <= c.left + 0.5, wrapped: t.height > parseFloat(getComputedStyle(heading).lineHeight) * 1.5, visible: c.width >= 48 && c.height >= 48, clicked });
      }
      const footer = document.createElement('div'); footer.className = 'modal-footer'; document.body.append(footer);
      return { results, footerDisplay: getComputedStyle(footer).display };
    })()`,
    })
    if (result.exceptionDetails) throw new Error(result.exceptionDetails.text)
    for (const item of result.result.value.results)
      assert.deepEqual(item, {
        inside: true,
        wrapped: true,
        visible: true,
        clicked: true,
      })
    assert.equal(result.result.value.footerDisplay, "block")
  } finally {
    socket?.close()
    browser.kill()
    await rm(profile, {
      recursive: true,
      force: true,
      maxRetries: 5,
      retryDelay: 100,
    })
  }
})
