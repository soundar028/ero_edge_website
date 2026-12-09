// Builds a URL for a file in public/, respecting the site's base path.
export const asset = (path) => `${import.meta.env.BASE_URL}${path}`;
