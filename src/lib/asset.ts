/** Public-folder path that also works when the site is served from a sub-folder (GitHub Pages). */
export const asset = (path: string) => `${import.meta.env.BASE_URL}${path.replace(/^\//, '')}`;
