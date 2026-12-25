// A per-launch override lets players bypass a broken GPU without changing saves.
export const basicGraphics = new URLSearchParams(window.location.search).get('graphics') === 'compat';
