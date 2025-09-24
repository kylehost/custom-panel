// simple polyfill for 'path'
export const join = (...elements: string[]) => elements.join('/').replace(/\/{1,}/g, '/');
export const dirname = (path: string) => path.split('/').slice(0, -1).join('/');
