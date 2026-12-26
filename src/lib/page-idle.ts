let whenIdle: Promise<void> | undefined;

/** Once per visit: the page has loaded and the browser has nothing better to do. */
export const pageIdle = () => whenIdle ??= new Promise((resolve) => {
  const rest = () => 'requestIdleCallback' in window ? requestIdleCallback(() => resolve(), { timeout: 3000 }) : setTimeout(resolve, 300);
  if (document.readyState === 'complete') {
    rest();
  } else {
    addEventListener('load', rest, { once: true });
  }
});
