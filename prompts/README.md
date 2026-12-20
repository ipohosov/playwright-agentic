# Course prompt library

All prompts are ready to use: copy them into Claude Code running in `project/`.
Every prompt follows the same **R-C-T-O-G** scheme:

| Block | What to write | Why |
|---|---|---|
| **R**ole | who the agent is in this task | sets the level and style |
| **C**ontext | where to get data (MCP, files, skills) | the agent does not guess sources |
| **T**ask | one task, a measurable result | less "creativity" |
| **O**utput | file path, format, response length | can be checked by a script |
| **G**uardrails | what is forbidden, what to do when unsure | safety and predictability |

| File | Lesson | Purpose |
|---|---|---|
| [01-mcp-explore.md](01-mcp-explore.md) | 03 | Playwright MCP: fill the form, exploration |
| [02-requirements.md](02-requirements.md) | 04 | Working with the requirements MCP |
| [03-planner.md](03-planner.md) | 05 | Gap analysis + Gherkin plan |
| [04-generator.md](04-generator.md) | 06 | Test generation strictly through POM |
| [05-healer-guarded.md](05-healer-guarded.md) | 07 | Diagnosis without auto-fixing |
| [06-cli-two-phase.md](06-cli-two-phase.md) | 08 | Playwright CLI: plan → generate |
| [07-assembly-line.md](07-assembly-line.md) | 09 | Assembly line of subagents |
