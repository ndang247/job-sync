// Node >= 25 defines global localStorage/sessionStorage getters that return undefined without
// --localstorage-file. Vitest's jsdom environment skips keys already on the global, so restore jsdom's.
const { window: jsdomWindow } = (globalThis as unknown as { jsdom: { window: Window } }).jsdom;

for (const key of ['localStorage', 'sessionStorage'] as const) {
  if (globalThis[key] === undefined) {
    Object.defineProperty(globalThis, key, { value: jsdomWindow[key], configurable: true });
  }
}
