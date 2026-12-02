export const scheduleOnRN = <Args extends unknown[]>(
  callback: (...args: Args) => void,
  ...args: Args
): void => callback(...args)
