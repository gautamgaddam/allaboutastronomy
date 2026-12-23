import test from 'node:test';
import assert from 'node:assert/strict';
import {gameRoute, routeURL, safeEntry} from './novaRoutes.js';
test('mode links round trip without inheriting the previous event or dropping the site base', () => {
  let url = new URL('https://example.org/base/game/?mode=race&sound=off');
  assert.equal(gameRoute(url.search), 'cup');
  for (const route of [
    'gate',
    'gate-flight',
    'race',
    'cup',
    'run',
    'story',
    'story-flight',
    'free',
    'free-flight',
    'coop',
    'coop-flight',
  ]) {
    url = routeURL(route, url);
    assert.equal(gameRoute(url.search), route);
    assert.equal(url.pathname, '/base/game/');
    assert.equal(url.searchParams.get('sound'), 'off');
  }
  assert.equal(url.searchParams.has('event'), false);
  assert.equal(gameRoute('?mode=bad&screen=flight'), 'story');
});
test('cold links never fabricate a live race or bypass a chapter unlock', () => {
  assert.deepEqual(['run', 'gate-flight', 'story-flight', 'free-flight'].map(safeEntry), [
    'cup',
    'gate',
    'story',
    'free',
  ]);
});
