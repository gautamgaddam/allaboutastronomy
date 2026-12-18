# Nova Frontier co-op server

Run from the site source root with Node 20+ and the installed project dependencies.

```bash
node server/nova-server.js
```

The default bind address is 127.0.0.1:8787. Set HOST and PORT for another bind address. Set NOVA_ALLOWED_ORIGINS to a comma-separated list of exact browser origins when serving the client elsewhere. Localhost origins are permitted for development. Use HTTPS with a reverse proxy and disable response buffering for the event stream when deploying. This server is a separate long-running Node process. A static site build cannot run it. Configure the client with its server URL after deployment. Do not expose the development server directly to the public internet.

## Protocol 1

- POST /api/nova/rooms/join with JSON `{"room":"frontier","name":"Pilot","shipId":"spectre"}` returns a session token, playerId, room and protocol. Room IDs contain 1–32 lowercase letters, digits or hyphens. Up to eight players per room.
- GET /api/nova/stream with `Authorization: Bearer TOKEN` streams SSE events. Use fetch streaming because native EventSource cannot set the authorization header. Each data event contains tick, ack, self, peers, entities, shots, effects and sector. Vector arrays are [x,y,z] and quaternion arrays are [x,y,z,w].
- POST /api/nova/input with the same authorization header and JSON `{"seq":1,"keys":["w"],"dx":0,"dy":0}`. Increment seq for each request. Send inputs periodically (for example 20 Hz), including empty keys as a heartbeat. Allowed keys are w,s,a,d,r,v,q,e,arrowup,arrowdown,arrowleft,arrowright,space or a literal space,shift,f,fire. Mouse deltas must be finite and within ±100. The response acknowledges the accepted sequence.
- POST /api/nova/leave with the authorization header and an empty JSON object ends the session.

The server runs fixed-step flight, owns the shared enemy patrol and resolves projectile hits and damage. It publishes approximately 15 snapshots per second. Sessions and room state are in memory and expire after a short disconnect. Reopening the stream with the same token within the grace period resumes the session. Credentials must be kept private and must not be included in URLs or logs.

## Verification and limitations

Run `node --test server/nova-server.test.js` for real HTTP and streaming tests with two sessions. This prototype has no durable account system, database, cross-server room routing, matchmaking or full production abuse protection. Add authenticated accounts, TLS, deployment-level rate limits, monitoring and durable storage before public multiplayer rollout. The co-op patrol is separate from the single-player story campaign.
