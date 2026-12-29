# Project rules — mobile-react-native-template

These rules win over every playbook. Every worker brief pastes this file verbatim, so keep it short (≤ 60 lines),
concrete and checkable. Fill it during onboarding (playbook `onboard.md`) and keep it current.

## Existing rules (source of truth — every brief pastes these sections verbatim; do not copy them here)
- `AGENTS.md` › StyleSheet rules
- `AGENTS.md` › Rules
<!-- Remove a line that is not a rule for agents; add `- `path` › Heading` lines for others. -->

## Stack (locked — changes need a human: `wf approve --stack`)
- «languages, frameworks and versions actually in use; services from the estimation»

## Never
- «commands that destroy shared data, e.g. "never run the full test suite: it truncates the shared test DB"»
- «files never edited by hand: generated code, vendored libraries, applied migrations»

## Always
- «project conventions an agent must follow: layers, naming, error handling, i18n, logging»

## Shared resources no agent touches
- «databases, accounts, devices, ports, services that other people or other worktrees use»

## Definition of done (on top of the card's Done when)
- «e.g. file-scoped lint clean, no new failure vs baseline, docs updated when the API changes»
