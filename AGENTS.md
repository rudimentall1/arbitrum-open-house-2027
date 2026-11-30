# Agent working rules

These rules are mandatory for every task in this repository.

## Mandatory project workflow

1. **Study before work.** Before starting any task, read the relevant project documentation and inspect the repository structure, dependencies, configuration, tests, and existing implementation. At minimum, review `AGENTS.md`, `PROJECT_CONTEXT.md`, `TASKS.md`, and `DECISIONS.md`; also read task-specific documentation before changing the affected area.
2. **Review prior work before researching.** Before starting research, read `PROJECT_CONTEXT.md`, `DECISIONS.md`, `TASKS.md`, `RESEARCH_LOG.md`, and `WINNER_MAP.md` when those files exist. Do not repeat searches or reconsider rejected directions without a specific new question or new evidence.
3. **Update documentation after significant changes.** Keep the relevant architecture, setup, operational instructions, decisions, risks, and task status current whenever implementation or project state changes materially.
4. **Do not present assumptions as facts.** Record only verified facts as facts. Clearly label assumptions, hypotheses, estimates, and unknowns; include evidence or a verification method where possible.
5. **Verify documentation before completion.** Before declaring a task complete, compare documentation against the actual code, repository structure, dependencies, commands, test results, deployment state, and Git state. Correct stale or contradictory statements.
6. **Commit related documentation with code.** When a code change requires documentation updates, include the code and its corresponding documentation in the same logical commit/PR. Do not leave required documentation changes for a later commit. A genuinely documentation-only task may use a focused documentation-only commit.

## Engineering standards

- Prefer small, focused changes over unnecessary rewrites.
- Preserve existing conventions and public interfaces unless a change is justified.
- Consider security, reliability, performance, and compatibility.
- Add or update tests for behavior changes.
- Run relevant tests, linting, and builds; report exactly what was and was not run.
- Never claim a check passed unless it was executed and passed.
- Record important architectural decisions in `DECISIONS.md` and update `PROJECT_CONTEXT.md` when project context changes.
- A prototype, positive conversation, testnet demo, or authorization decision is not proof of paying demand, partnership, production usage, or successful external execution.
- Do not reintroduce projects explicitly excluded in `DECISIONS.md` as candidates unless the user explicitly reverses that decision.
