## Overview
<!-- What does this PR do and why? Link the issue, doc or plan it comes from, if any. -->


## Type of change
<!-- Tick one. CI derives the version bump from the source branch name, so name the branch accordingly. -->
- [ ] Fix (`fix/*`)
- [ ] Feature / improvement (`feature/*`, `refactor/*`, …)
- [ ] Breaking change (`major/*`)
- [ ] Docs / chore only — no release needed

## Changelog
<!-- L'entrada d'aquest PR al changelog, en català, pensada per a qui actualitza el lloc: es mostra al modal «Veure detalls» de WordPress. UNA línia per canvi, amb el que es nota (no el com): sense noms de fitxers, funcions ni pipeline, ni referències a PRs, i començant pel resultat («Les icones es veuen a…»). Escriu «cap» si el PR no ha de sortir (docs, CI, refactors sense efecte visible); buit = s'agafa l'Overview. No editis changelog.md a mà. -->


## How was it tested?
<!-- Unit tests, integration tests, local Docker site, simulator, manual steps… -->


## Screenshots
<!-- Only for UI, map or template changes. Remove this section otherwise. -->


## Checklist
- [ ] Code, identifiers and comments are in English; user-facing strings are in Catalan via i18n
- [ ] Follows the coding standards in `catalunya-medieval-skills`
- [ ] Self-reviewed the diff: no debug leftovers, no secrets or credentials
- [ ] `## Changelog` section filled in (or «cap»); `changelog.md` not edited by hand — CI writes it from the merged PRs and bumps the version
- [ ] Docs updated (README / `docs/` / `CLAUDE.md`) where behaviour changed
- [ ] Tests added or updated; new and existing tests pass locally
- [ ] No new warnings or lint errors
- [ ] PR title reads well as the squash-commit message

## Post-merge
<!-- Anything to do after the release run finishes: deploy the map screenshot (`npm run deploy`), update the plugin from wp-admin, run a script in prod… Remove if none. -->
