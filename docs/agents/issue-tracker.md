# Issue tracker: Local Markdown

The spec (PRD) and tickets for this repo live as markdown files in `docs/`.

## Conventions

- The spec is `docs/PRD.md`
- Implementation tickets are one file per ticket at `docs/tickets/<NN>-<slug>.md`, numbered from `01` in dependency order, never a single combined tickets file
- Triage state is recorded as a `Status:` line near the top of each ticket file (`ready-for-agent`, `in-progress`, `done`)
- Blocking edges are a `Blocked by:` line near the top of each ticket file
- Comments and conversation history append to the bottom of the file under a `## Comments` heading

## When a skill says "publish to the issue tracker"

Create a new file under `docs/` (the spec) or `docs/tickets/` (a ticket).

## When a skill says "fetch the relevant ticket"

Read the file at the referenced path. The user will normally pass the path or the ticket number directly.
