# Code review checks

These checks are applied to every substantial change before it is committed or released. Apply the matching sections, fix findings first, and report anything that could not be verified. Never claim a check that was not performed.

## Implementation review

- Compare the change against the original request, surrounding code, project conventions and affected consumers.
- Prefer simplifying or reusing existing code over adding new code; identify concrete simplification opportunities, but do not refactor without a purpose.
- Review correctness, concurrency (event loop versus executor), error handling, performance, data compatibility and test coverage.
- Run the focused automated tests and, when useful and feasible, a realistic manual test. Never change data in a live Home Assistant installation without approval.
- Summarize findings, changes, tests and remaining limitations.
- Update affected documentation, workflow diagrams and screenshots whenever the described behaviour changes.

## Structural refactoring

- Establish the current behavior, public interfaces, dependencies, tests and working-tree state before moving code; look for existing shared helpers before proposing new modules.
- Organize code around clear responsibilities; do not split files or introduce abstractions solely to reduce file size.
- Keep refactors behavior-preserving: update imports and call sites consistently, preserve externally used interfaces, and do not mix in unrelated features or stored-data changes.
- Run focused tests for the affected behavior plus lint, type and build checks; add targeted regression tests when existing tests do not protect behavior at risk.
- Review the result for duplication, unnecessary indirection, dependency cycles and remaining simplifications.

## UI changes (Vue panel)

- Reuse existing components, composables and patterns; clarify behavior or scope when several reasonable UX choices exist.
- Preserve existing functionality and state unless a change is requested; handle loading, empty, error, retry and stale-data states without masking broken contracts.
- Keep the panel usable with keyboard and assistive technology (labels, roles, focus); check responsive layouts and both light and dark Home Assistant themes.
- Keep components cohesive and extract substantial stateful logic into composables; avoid splits without a purpose.
- Add focused tests for new or changed behavior, run the frontend checks and build, and verify the real user flow in a browser with synthetic data. State clearly which checks were mocked and which ran against real integrations.
- Update the README and translations when the interface changes; `strings.json` and `translations/{en,de}.json` must stay in sync (enforced by the integration test).

## Security and stability

- WebSocket commands must be admin-only and fully validated with voluptuous (ranges, whitelists, exclusive keys), including an explicit error when no valid variant is supplied.
- No XSS sinks: no `v-html`, `innerHTML` or equivalents; render registry and user-provided strings only through escaped interpolation or `.prop` bindings.
- Bound every loop over history or registry data, protect against device-parent cycles, and run heavy work in executors instead of the event loop.
- Treat `hass`-provided registry data as untrusted display data; validate attribute values such as colors before use.
- Guard environment-dependent APIs (for example `Intl` time zones) so unexpected input cannot break panel rendering.
- Keep secrets out of code, logs and diagnostics; diagnostics must not contain entity names or exact switching times.

## Release checks

- Bump the version in `package.json`, `package-lock.json`, `pyproject.toml` and `manifest.json` together, rebuild the frontend bundle and include it in the commit.
- Run the full command list in [README → Development](../README.md#development) successfully before tagging.
- Keep beta release notes user-facing: what changes for users, known limitations, update steps and the early-beta warning.
