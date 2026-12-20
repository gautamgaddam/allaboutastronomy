// Vite includes the trailing slash for both root and project-site builds.
export function sitePath(path) {
  return import.meta.env.BASE_URL + path.replace(/^\//, '');
}
