# Agent guidance for Nova Frontier

For changes to `src/game/`, `server/nova-server.js`, or the game design plan, read [.agents/skills/nova-game-development/SKILL.md](.agents/skills/nova-game-development/SKILL.md) first. Use its game rules and physics checklist when planning, implementing, or reviewing gameplay.

For every Nova Frontier or Scrapjaw request, apply the [game brief skill](.agents/skills/nova-game-brief/SKILL.md) after the development rules. Translate shorthand into player outcomes and observable checks. Use [Nova testing](.agents/skills/nova-game-testing/SKILL.md), [race balance](.agents/skills/nova-race-balance/SKILL.md) for the hover championship and [Scrapjaw playtesting](.agents/skills/scrapjaw-playtest/SKILL.md) for the arcade when relevant. Pass these instructions along when handing work to another agent.

The game is an original fictional setting. Keep its characters, ships, factions, and art original when using other games as design references.

The project runs with Node `^20.19.0 || >=22.12.0`. Run the focused test for the changed behavior, then `npm test` and `npm run build` before reporting a gameplay milestone complete.

When the user requests a direction review by an agent, use [nova_direction](.codex/agents/nova-direction.toml). The [direction review](docs/NOVA_DIRECTION.md) records findings and proposed playtests.
