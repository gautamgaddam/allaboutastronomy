// The host serves one game entry point. Use query routes so links survive a static deploy.
export function gameRoute(search) {
  const params = new URLSearchParams(search);
  const mode = params.get('mode');
  const screen = params.get('screen');
  if (mode === 'race') {
    if (params.get('event') === 'gate') return screen === 'flight' ? 'gate-flight' : 'gate';
    if (screen === 'run') return 'run';
    return screen === 'hangar' ? 'race' : 'cup';
  }
  if (mode === 'free') {
    if (screen === 'patrol') return 'coop-flight';
    if (screen === 'coop') return 'coop';
    return screen === 'flight' ? 'free-flight' : 'free';
  }
  return mode === 'story' && screen === 'flight' ? 'story-flight' : 'story';
}

const routes = {
  story: 'story',
  free: 'free',
  coop: 'free&screen=coop',
  race: 'race&screen=hangar',
  gate: 'race&event=gate',
  cup: 'race',
  run: 'race&screen=run',
  'coop-flight': 'free&screen=patrol',
  'story-flight': 'story&screen=flight',
  'free-flight': 'free&screen=flight',
  'gate-flight': 'race&event=gate&screen=flight',
};

export function routeURL(route, href) {
  const url = new URL(href);
  for (const key of ['mode', 'event', 'screen']) url.searchParams.delete(key);
  for (const [key, value] of new URLSearchParams('mode=' + routes[route])) url.searchParams.set(key, value);
  return url;
}

export function safeEntry(route) {
  return route === 'run' ? 'cup' : route.replace(/-flight$/, '');
}
