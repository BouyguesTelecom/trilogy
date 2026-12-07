import assert from "node:assert/strict"
import { spawn } from "node:child_process"
import { mkdtemp, rm } from "node:fs/promises"
import { tmpdir } from "node:os"
import { join } from "node:path"
import { test } from "node:test"

const chrome =
  process.env.CHROME_PATH ||
  "/Applications/Google Chrome.app/Contents/MacOS/Google Chrome"
const url = process.env.DRAWER_TEST_URL || "http://localhost:5180/#/drawer"

test("drawer snaps follow the pointer without detaching from any edge", async () => {
  const profile = await mkdtemp(join(tmpdir(), "drawer-browser-"))
  const browser = spawn(chrome, [
    "--headless=new",
    "--no-first-run",
    "--disable-gpu",
    "--window-size=1200,800",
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
      if (msg.error) request.reject(new Error(msg.error.message))
      else request.resolve(msg.result)
    })
    const send = (method, params = {}) =>
      new Promise((resolve, reject) => {
        const key = ++id
        pending.set(key, { resolve, reject })
        socket.send(JSON.stringify({ id: key, method, params }))
      })
    const evaluate = async (expression) => {
      const result = await send("Runtime.evaluate", {
        expression,
        awaitPromise: true,
        returnByValue: true,
      })
      if (result.exceptionDetails)
        throw new Error(
          result.exceptionDetails.exception?.description ||
            result.exceptionDetails.text
        )
      return result.result.value
    }
    await send("Emulation.setDeviceMetricsOverride", {
      width: 1200,
      height: 800,
      deviceScaleFactor: 1,
      mobile: false,
    })
    await send("Page.navigate", { url })
    await evaluate(
      `new Promise((resolve, reject) => { const timeout = setTimeout(() => { observer.disconnect(); reject(Error('Drawer screen unavailable')); }, 15000); const observer = new MutationObserver(check); function check() { if (location.hash === '#/drawer' && document.body.textContent.includes('Drawer right')) { clearTimeout(timeout); observer.disconnect(); resolve(); } } observer.observe(document, { childList: true, subtree: true }); check(); })`
    )
    const openSide = (side) =>
      evaluate(
        `(() => {const root=Array.from(document.querySelectorAll('.drawer')).find(el=>el.parentElement.parentElement.firstElementChild.textContent.trim()==='Drawer ${side}');if(!root)return false;root.querySelector('button').click();return true})()`
      )
    for (const side of ["bottom", "top", "left", "right"]) {
      const opened = await openSide(side)
      assert.equal(opened, true, `trigger ${side}`)
      await evaluate(`new Promise(resolve => setTimeout(resolve, 350))`)
      const layout = await evaluate(
        `(() => {const p=document.querySelector('.drawer-content--${side}'),f=p.querySelector('.drawer-footer'),b=p.querySelector('.drawer-body');const r=p.getBoundingClientRect(),fr=f.getBoundingClientRect();return {bottom:r.bottom,footerBottom:fr.bottom,bodyBottom:b.getBoundingClientRect().bottom,footerTop:fr.top}})()`
      )
      assert.ok(
        Math.abs(layout.footerBottom - layout.bottom) < 2,
        `${side}: footer at bottom`
      )
      const longLayout = await evaluate(
        `(() => {const p=document.querySelector('.drawer-content--${side}'),b=p.querySelector('.drawer-body'),f=p.querySelector('.drawer-footer');const extra=document.createElement('div');extra.style.height='2000px';extra.dataset.testLong='true';b.append(extra);const r=p.getBoundingClientRect(),fr=f.getBoundingClientRect();return {bottom:r.bottom,footerBottom:fr.bottom,footerTop:fr.top,bodyBottom:b.getBoundingClientRect().bottom,scrollHeight:b.scrollHeight,clientHeight:b.clientHeight}})()`
      )
      assert.ok(
        Math.abs(longLayout.footerBottom - longLayout.bottom) < 2,
        `${side}: footer stays at bottom with long content`
      )
      assert.ok(
        longLayout.bodyBottom <= longLayout.footerTop + 1 &&
          longLayout.scrollHeight > longLayout.clientHeight,
        `${side}: body scrolls without covering footer`
      )
      const bodyCenter = await evaluate(
        `(() => {const r=document.querySelector('.drawer-content--${side} .drawer-body').getBoundingClientRect();return {x:r.left+r.width/2,y:r.top+r.height/2}})()`
      )
      await send("Input.dispatchMouseEvent", {
        type: "mousePressed",
        ...bodyCenter,
        button: "left",
        buttons: 1,
        clickCount: 1,
      })
      assert.equal(
        await evaluate(
          `document.querySelector('.drawer-content--${side}').dataset.dragging`
        ),
        undefined,
        `${side}: body does not start a drawer drag`
      )
      await send("Input.dispatchMouseEvent", {
        type: "mouseReleased",
        ...bodyCenter,
        button: "left",
        buttons: 0,
        clickCount: 1,
      })
      await send("Input.dispatchMouseEvent", {
        type: "mouseWheel",
        ...bodyCenter,
        deltaX: 0,
        deltaY: 400,
      })
      await evaluate(`new Promise(requestAnimationFrame)`)
      await evaluate(`new Promise(requestAnimationFrame)`)
      assert.ok(
        (await evaluate(
          `document.querySelector('.drawer-content--${side} .drawer-body').scrollTop`
        )) > 0,
        `${side}: long content scrolls`
      )
      await evaluate(
        `document.querySelector('.drawer-content--${side} .drawer-body').scrollTop=0`
      )
      await evaluate(
        `document.querySelector('.drawer-content--${side} [data-test-long]').remove()`
      )
      const rect = await evaluate(
        `(() => { const p = document.querySelector('.drawer-content--${side}'); const r = p.getBoundingClientRect(); return { left:r.left, right:r.right, top:r.top, bottom:r.bottom, width:r.width, height:r.height, vw:innerWidth, vh:innerHeight } })()`
      )
      const vertical = side === "top" || side === "bottom"
      assert.ok(
        Math.abs(
          (vertical ? rect.height : rect.width) - (vertical ? 200 : 300)
        ) < 3,
        `${side}: opens at the first snap point`
      )
      const start = {
        x: vertical ? 200 : rect.left + 50,
        y: vertical ? (side === "top" ? rect.bottom - 50 : rect.top + 50) : 20,
      }
      const move = vertical
        ? { x: start.x, y: start.y + (side === "bottom" ? -280 : 280) }
        : { x: start.x + (side === "right" ? -420 : 420), y: start.y }
      await send("Input.dispatchMouseEvent", {
        type: "mousePressed",
        ...start,
        button: "left",
        buttons: 1,
        clickCount: 1,
      })
      await send("Input.dispatchMouseEvent", {
        type: "mouseMoved",
        ...move,
        button: "left",
        buttons: 1,
      })
      await evaluate(`new Promise(requestAnimationFrame)`)
      const during = await evaluate(
        `(() => {const p=document.querySelector('.drawer-content--${side}');const r=p.getBoundingClientRect();return {left:r.left,right:r.right,top:r.top,bottom:r.bottom,width:r.width,height:r.height,dragging:p.dataset.dragging}})()`
      )
      assert.equal(during.dragging, "true", `${side}: pointer captured`)
      assert.ok(
        Math.abs(
          side === "right"
            ? during.right - rect.vw
            : side === "left"
              ? during.left
              : side === "bottom"
                ? during.bottom - rect.vh
                : during.top
        ) < 1,
        `${side}: stays anchored`
      )
      assert.ok(
        Math.abs(
          (vertical ? during.height : during.width) - (vertical ? 480 : 720)
        ) < 3,
        `${side}: follows pointer`
      )
      await send("Input.dispatchMouseEvent", {
        type: "mouseReleased",
        ...move,
        button: "left",
        buttons: 0,
        clickCount: 1,
      })
      const immediate = await evaluate(
        `(() => {const p=document.querySelector('.drawer-content--${side}');const r=p.getBoundingClientRect();return {size:${vertical ? "r.height" : "r.width"},animation:getComputedStyle(p).animationName,transition:getComputedStyle(p).transitionDuration}})()`
      )
      assert.ok(
        Math.abs(immediate.size - (vertical ? 480 : 720)) < 10,
        `${side}: no jump on release`
      )
      assert.equal(
        immediate.animation,
        "none",
        `${side}: entry animation does not restart`
      )
      const frames = await evaluate(
        `new Promise(resolve => {const result=[];const start=performance.now();function frame(now){const r=document.querySelector('.drawer-content--${side}').getBoundingClientRect();result.push({size:${vertical ? "r.height" : "r.width"},edge:${side === "right" ? "r.right - innerWidth" : side === "left" ? "r.left" : side === "bottom" ? "r.bottom - innerHeight" : "r.top"}});if(now-start<320)requestAnimationFrame(frame);else resolve(result)}requestAnimationFrame(frame)})`
      )
      assert.ok(
        frames.every((frame) => Math.abs(frame.edge) < 1),
        `${side}: transition stays anchored`
      )
      assert.ok(
        frames.every(
          (frame) =>
            frame.size >= (vertical ? 399 : 599) &&
            frame.size <= (vertical ? 481 : 721)
        ),
        `${side}: no intermediate size jump`
      )
      const settled = await evaluate(
        `(() => {const r=document.querySelector('.drawer-content--${side}').getBoundingClientRect();return ${vertical ? "r.height" : "r.width"}})()`
      )
      assert.ok(
        Math.abs(settled - (vertical ? 400 : 600)) < 3,
        `${side}: snapped to 50%`
      )
      assert.ok(
        Math.abs(
          await evaluate(
            `(() => {const p=document.querySelector('.drawer-content--${side}');return p.getBoundingClientRect().bottom-p.querySelector('.drawer-footer').getBoundingClientRect().bottom})()`
          )
        ) < 2,
        `${side}: footer remains at the bottom after snapping`
      )
      await evaluate(
        `document.querySelector('.drawer-content--${side} .drawer-close').click()`
      )
      await evaluate(`new Promise(resolve => setTimeout(resolve, 300))`)
      await openSide(side)
      const reopeningFrames = await evaluate(
        `new Promise(resolve => {const result=[];const start=performance.now();function frame(now){const p=document.querySelector('.drawer-content--${side}');const r=p.getBoundingClientRect();const body=p.querySelector('.drawer-body').getBoundingClientRect();result.push({size:${vertical ? "r.height" : "r.width"},bodyWidth:body.width});if(now-start<320)requestAnimationFrame(frame);else resolve(result)}requestAnimationFrame(frame)})`
      )
      assert.ok(
        reopeningFrames.every(
          ({ size }) => Math.abs(size - (vertical ? 200 : 300)) < 3
        ),
        `${side}: reopening retains the initial size throughout: ${JSON.stringify(reopeningFrames)}`
      )
      assert.ok(
        reopeningFrames.every(
          ({ bodyWidth }) =>
            Math.abs(bodyWidth - reopeningFrames[0].bodyWidth) < 2
        ),
        `${side}: reopening does not reflow the text`
      )
      const reopened = await evaluate(
        `(() => {const r=document.querySelector('.drawer-content--${side}').getBoundingClientRect();return ${vertical ? "r.height" : "r.width"}})()`
      )
      assert.ok(
        Math.abs(reopened - (vertical ? 200 : 300)) < 3,
        `${side}: reopening resets to the first point`
      )
      const expandKey =
        side === "bottom"
          ? "ArrowUp"
          : side === "top"
            ? "ArrowDown"
            : side === "right"
              ? "ArrowLeft"
              : "ArrowRight"
      await evaluate(
        `document.querySelector('.drawer-content--${side}').dispatchEvent(new KeyboardEvent('keydown',{key:'${expandKey}',bubbles:true}))`
      )
      await evaluate(`new Promise(resolve => setTimeout(resolve, 80))`)
      const beforeInterruptedClose = await evaluate(
        `(() => {const r=document.querySelector('.drawer-content--${side}').getBoundingClientRect();return ${vertical ? "r.height" : "r.width"}})()`
      )
      await evaluate(
        `document.querySelector('.drawer-content--${side} .drawer-close').click()`
      )
      const closingStyle = await evaluate(
        `document.querySelector('.drawer-content--${side}').getAttribute('style')`
      )
      const interruptedFrames = await evaluate(
        `new Promise(resolve => {const out=[];const start=performance.now();function tick(t){const p=document.querySelector('.drawer-content--${side}');if(p){const r=p.getBoundingClientRect();out.push(${vertical ? "r.height" : "r.width"})}if(t-start<180)requestAnimationFrame(tick);else resolve(out)}requestAnimationFrame(tick)})`
      )
      assert.ok(
        interruptedFrames.length > 2 &&
          interruptedFrames.every(
            (size) => Math.abs(size - beforeInterruptedClose) < 3
          ),
        `${side}: closing keeps the current size: ${beforeInterruptedClose}, ${closingStyle}, ${JSON.stringify(interruptedFrames)}`
      )
      await openSide(side)
      const rapidFrames = await evaluate(
        `new Promise(resolve => {const result=[];const start=performance.now();function frame(now){const p=document.querySelector('.drawer-content--${side}');const r=p.getBoundingClientRect();result.push({size:${vertical ? "r.height" : "r.width"},distance:${side === "bottom" ? "r.bottom-innerHeight" : side === "top" ? "-r.top" : side === "right" ? "r.right-innerWidth" : "-r.left"}});if(now-start<320)requestAnimationFrame(frame);else resolve(result)}requestAnimationFrame(frame)})`
      )
      assert.ok(
        rapidFrames.every(
          ({ size }) => Math.abs(size - (vertical ? 200 : 300)) < 3
        ),
        `${side}: rapid reopening keeps its initial size: ${JSON.stringify(rapidFrames)}`
      )
      assert.ok(
        rapidFrames.every(
          (frame, index) =>
            index === 0 || frame.distance <= rapidFrames[index - 1].distance + 2
        ),
        `${side}: rapid reopening does not bounce: ${JSON.stringify(rapidFrames)}`
      )
      await evaluate(
        `document.querySelector('.drawer-content--${side} .drawer-close').click()`
      )
      await evaluate(`new Promise(resolve => setTimeout(resolve, 300))`)
    }
    await send("Emulation.setEmulatedMedia", {
      features: [{ name: "prefers-reduced-motion", value: "reduce" }],
    })
    await openSide("bottom")
    await evaluate(
      `document.querySelector('.drawer-content--bottom').dispatchEvent(new KeyboardEvent('keydown',{key:'ArrowUp',bubbles:true}))`
    )
    const reduced = await evaluate(
      `(() => {const p=document.querySelector('.drawer-content--bottom');const s=getComputedStyle(p);return {animation:s.animationName,transition:s.transitionDuration,height:p.getBoundingClientRect().height}})()`
    )
    assert.equal(reduced.animation, "none", "reduced motion disables entry")
    assert.ok(
      parseFloat(reduced.transition) < 0.001,
      "reduced motion disables snap motion"
    )
    assert.ok(Math.abs(reduced.height - 400) < 3, "snap remains operable")
    await evaluate(
      `document.querySelector('.drawer-content--bottom .drawer-close').click()`
    )
    await send("Emulation.setEmulatedMedia", { features: [] })
    await evaluate(
      `Array.from(document.querySelectorAll('span,button')).find(n => n.textContent.trim() === 'Open protected drawer' && !n.children.length).click()`
    )
    await evaluate(`new Promise(resolve => setTimeout(resolve, 350))`)
    const bottom = await evaluate(
      `(() => {const r=document.querySelector('.drawer-content--bottom').getBoundingClientRect();return {top:r.top,bottom:r.bottom}})()`
    )
    const from = { x: 200, y: bottom.top + 20 }
    const to = { x: 200, y: bottom.top - 100 }
    await send("Input.dispatchMouseEvent", {
      type: "mousePressed",
      ...from,
      button: "left",
      buttons: 1,
      clickCount: 1,
    })
    await send("Input.dispatchMouseEvent", {
      type: "mouseMoved",
      ...to,
      button: "left",
      buttons: 1,
    })
    await evaluate(`new Promise(requestAnimationFrame)`)
    const anchored = await evaluate(
      `document.querySelector('.drawer-content--bottom').getBoundingClientRect().bottom`
    )
    assert.ok(
      Math.abs(anchored - bottom.bottom) < 1,
      "no-snap drawer does not detach when dragged inward"
    )
    assert.equal(
      await evaluate(
        `document.querySelector('.drawer-content--bottom').dataset.draggable`
      ),
      "false",
      "dragging is disabled by default"
    )
    await send("Input.dispatchMouseEvent", {
      type: "mouseReleased",
      ...to,
      button: "left",
      buttons: 0,
      clickCount: 1,
    })
    assert.equal(
      await evaluate(`!!document.querySelector('[role=dialog]')`),
      true
    )
    await evaluate(
      `document.querySelector('.drawer-content--bottom .drawer-close').click()`
    )
    await evaluate(`new Promise(resolve => setTimeout(resolve, 300))`)

    await evaluate(
      `Array.from(document.querySelectorAll('span,button')).find(n => n.textContent.trim() === 'Open draggable drawer' && !n.children.length).click()`
    )
    await evaluate(`new Promise(resolve => setTimeout(resolve, 350))`)
    const simple = await evaluate(
      `(() => {const r=document.querySelector('.drawer-content--bottom').getBoundingClientRect();return {top:r.top,height:r.height}})()`
    )
    const simpleStart = { x: 200, y: simple.top + 10 }
    const simpleEnd = {
      x: 200,
      y: simpleStart.y + Math.ceil(simple.height * 0.6),
    }
    await send("Input.dispatchMouseEvent", {
      type: "mousePressed",
      ...simpleStart,
      button: "left",
      buttons: 1,
      clickCount: 1,
    })
    await send("Input.dispatchMouseEvent", {
      type: "mouseMoved",
      ...simpleEnd,
      button: "left",
      buttons: 1,
    })
    await evaluate(`new Promise(requestAnimationFrame)`)
    const beforeClose = await evaluate(
      `document.querySelector('.drawer-content--bottom').getBoundingClientRect().top`
    )
    await send("Input.dispatchMouseEvent", {
      type: "mouseReleased",
      ...simpleEnd,
      button: "left",
      buttons: 0,
      clickCount: 1,
    })
    const closeFrames = await evaluate(
      `new Promise(resolve=>{const out=[];const start=performance.now();function tick(t){const p=document.querySelector('.drawer-content--bottom');if(p)out.push(p.getBoundingClientRect().top);if(t-start<180)requestAnimationFrame(tick);else resolve(out)}requestAnimationFrame(tick)})`
    )
    assert.ok(
      closeFrames.length > 2 &&
        closeFrames.every((top) => top >= beforeClose - 2),
      "no bounce when closing without snap points"
    )
    await evaluate(`new Promise(resolve => setTimeout(resolve, 300))`)

    await openSide("right")
    await evaluate(`new Promise(resolve => setTimeout(resolve, 350))`)
    const narrow = await evaluate(
      `(() => {const r=document.querySelector('.drawer-content--right').getBoundingClientRect();return {left:r.left,width:r.width}})()`
    )
    const snapStart = { x: narrow.left + 40, y: 20 }
    const snapEnd = { x: snapStart.x + 180, y: snapStart.y }
    await send("Input.dispatchMouseEvent", {
      type: "mousePressed",
      ...snapStart,
      button: "left",
      buttons: 1,
      clickCount: 1,
    })
    await send("Input.dispatchMouseEvent", {
      type: "mouseMoved",
      ...snapEnd,
      button: "left",
      buttons: 1,
    })
    await evaluate(`new Promise(requestAnimationFrame)`)
    const beforeSnapClose = await evaluate(
      `(() => {const r=document.querySelector('.drawer-content--right').getBoundingClientRect();return {left:r.left,width:r.width}})()`
    )
    assert.ok(
      Math.abs(beforeSnapClose.width - narrow.width) < 1,
      "drawer keeps its minimum snap width while dismissing"
    )
    await send("Input.dispatchMouseEvent", {
      type: "mouseReleased",
      ...snapEnd,
      button: "left",
      buttons: 0,
      clickCount: 1,
    })
    const snapFrames = await evaluate(
      `new Promise(resolve=>{const out=[];const start=performance.now();function tick(t){const p=document.querySelector('.drawer-content--right');if(p){const r=p.getBoundingClientRect();out.push({left:r.left,width:r.width})}if(t-start<180)requestAnimationFrame(tick);else resolve(out)}requestAnimationFrame(tick)})`
    )
    assert.ok(
      snapFrames.length > 2 &&
        snapFrames.every(
          ({ width, left }) =>
            Math.abs(width - narrow.width) < 2 &&
            left >= beforeSnapClose.left - 2
        ),
      "snap dismissal keeps content width and does not bounce"
    )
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
