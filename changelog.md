# Changelog

All notable changes to this project will be documented in this file.

## [13.25.1] - 2026-12-31

### Changed
- Bump glob override to 15 to fix security alerts (#124)

## [13.25.0] - 2026-12-31

### Changed
- Bump ws from 8.23.1 to 8.23.4 (#122)
- Bump js-yaml from 3.15.2 to 3.15.3 (#123)

## [13.24.0] - 2026-12-31

### Changed
- Bump minimatch from 11.0.10 to 11.0.31 (#121)

## [13.23.0] - 2026-12-21

### Changed
- Add test-all script for the pre-push hook (#120)

## [13.22.1] - 2026-12-20

### Changed
- fix: drop Bootstrap and unused files from the demo and update jQuery (#119)

## [13.22.0] - 2026-12-05

### Changed
- Update Jest to 30.5 and clear npm audit alerts (#118)

## [13.21.0] - 2026-12-05

### Changed
- Bump cross-spawn from 7.0.6 to 7.1.2 (#116)

## [13.20.0] - 2026-12-05

### Changed
- Bump terser from 5.48.0 to 5.51.4 (#117)

## [13.19.0] - 2026-12-02

### Changed
- Bump http-proxy-middleware from 4.2.0 to 4.2.2 (#115)

## [13.18.0] - 2026-11-03

### Changed
- Bump qs from 6.16.0 to 6.17.1 (#114)

## [13.17.0] - 2026-11-03

### Changed
- Bump fast-uri from 3.1.8 to 3.1.9 (#113)

## [13.16.0] - 2026-10-22

### Changed
- Bump launch-editor from 2.14.1 to 2.14.2 (#110)

## [13.15.0] - 2026-10-21

### Changed
- Demo buttons to switch map features (#112)

## [13.14.1] - 2026-10-21

### Changed
- Demo data points to production instead of localhost (#111)

## [13.14.0] - 2026-10-21

### Changed
- Keep only the latest demo version in a fixed directory (#109)

## [13.13.0] - 2026-10-13

### Changed
- Fix dev-dependency audit warnings (sprintf-js, fast-uri) (#108)

## [13.12.0] - 2026-10-13

### Changed
- Optional choropleth: colour each comarca by how many buildings it has (#107)

## [13.11.0] - 2026-10-08

### Changed
- Bump proxy-addr from 2.0.7 to 2.0.8 (#106)
- Bump compression from 1.8.1 to 1.8.2 (#105)
- Bump brace-expansion (#104)
- Bump shell-quote from 1.10.0 to 1.12.0 (#103)

## [13.10.0] - 2026-10-08

### Changed
- Les releases fetes amb merges seguits ja no es trepitgen (#102)
- Bump webpack-dev-middleware from 8.1.1 to 8.3.0 (#101)

## [13.9.0] - 2026-09-19

### Changed
- Send the host's map-data nonce as an X-CM-Nonce header instead of relying on the URL

## [13.8.2] - 2026-09-18

### Changed
- Bump js-yaml to 3.15.2 (GHSA-2883-xcg3-v3hh)

## [13.8.1] - 2026-09-05

### Changed
- Fix dependencies

## [13.8.0] - 2026-09-05

### Changed
- Add a manual release workflow

## [13.7.0] - 2026-09-04

### Changed
- Add the release screenshot for v13.6 and point the README at it

## [13.6.0] - 2026-09-04

### Changed
- Follow the host page's dark theme

## [13.5.1] - 2026-08-25

### Changed
- Fix/explicit images url

## [13.5.0] - 2026-08-13

### Changed
- Add release screenshot for v13.4.1

## [13.4.1] - 2026-08-13

### Changed
- Make the text panel background transparent instead of white

## [13.4.0] - 2026-08-04

### Changed
- Upgrade dependencies: security patches + webpack-dev-server 6

## [13.3.0] - 2026-07-11

### Changed
- update versions

## [13.2.0] - 2026-07-11

### Changed
- add auto release

## [13.1.3] - 2026-06-17
### Fixed
- `catalunya-map-main.js`: substituït `show()` + `fadeIn()` redundants i `toggle()` per un fade de blanc via `#map-overlay` — el mapa apareix ara amb transició suau en lloc de sobtadament

## [13.1.2] - 2026-06-07
### Fixed
- `createLlistaComarquesText`: guard against `null` comarca name in sort comparator (`null ?? ''`) to prevent `TypeError: Cannot read properties of null (reading 'localeCompare')` when map data has missing names
- `buildComarcaStats`: strip query string (`?ver=…`) from `comarquesJsonUrl` before deriving `imagesUrl`, preventing broken marker icon paths when WordPress appends cache-busting parameters
- `createLlistaComarquesText`: filter out comarques with empty or missing names before rendering the list, preventing blank entries at the top when map data has entries with no name

## [13.1.1] - 2026-05-30
### Changed
- Improved test suite to reach 100% coverage across all source files (statements, branches, functions, lines)
- Added `scripts/deploy.js` for SFTP deployment (`npm run deploy`)
- Added `CLAUDE.md` with release checklist and development notes

## [13.1.0] - 2026-05-27
### Added
- Exposed map instance as `window.cmMapManager` so host pages can access the map programmatically.
- Added `recalcPositions()` method to `CatMap` to recompute and reposition comarca and capital labels (useful after dynamic layout changes).

## [13.0.0] - 2026-05-26
### Added
- Added `markersJsonUrl` config option to load a second JSON feed with building markers.
- Added `buildComarcaStats()` helper that aggregates marker counts per comarca and building type, generating an HTML breakdown injected into each comarca's info panel.
- Added `BUILDING_TYPES` constant listing all 15 supported building categories grouped by type (militar, civil, religios, altres).

### Changed
- Replaced `url_json` config key with `comarquesJsonUrl` (breaking rename).
- Migrated data loading from jQuery `$.ajax` to `Promise.all([fetch(), fetch()])`, loading comarques and markers in parallel.
- Map wrapper height is now dynamic (`mapHeight + 100 px`) instead of the hard-coded `700 px`.
- Increased default `textInitWidth` from 250 to 280 px.
- Redesigned side panel CSS: system font stack, scrollable panel, structured comarca-info component (`.cm-comarca-info`, `.cm-type-list`, `.cm-type-item`, `.cm-type-count`, `.cm-type-total`).
- Redesigned legend with glassmorphism style (backdrop blur, rounded card, compact rows).
- Removed legacy CSS classes: `.llistat-edificis`, `.button`, `.background`, `.badge`, `.greyBackground`, `#infoEdifici`, `#veure-contingut` (complex variant).

## [12.0.0] - 2026-05-16
### Added
- Added `buildPlugin` command to compile the project for plugin usage and automate copying files to the plugin directory.
- Fixed 20 npm security vulnerabilities via `npm audit fix`.
- Resolved 4 low-severity vulnerabilities in jsdom dependency chain by upgrading Jest ecosystem from v29 to v30 (`jest`, `jest-environment-jsdom`, `@jest/globals`, `babel-jest`).
- Fixed Jest v30 breaking change: replaced non-spec-compliant `delete window.location` test pattern with `testEnvironmentOptions.url` in Jest configuration.

## [11.0.0]
- Center names by default using `getBox`.
- Update to 2.3.0 Raphaël JS library.
- Add use of `extra_x` and `extra_y` to help to place names.

## [10.0.0]
- Migration to Webpack.
- Add Comarca Llucanès.

## [9.0.0]
- Integration with BrowserSync.
- Change build system to Gulp.

## [8.0.0]
- Add `grunt-contrib-watch` package.
- Add `grunt-replace` package.
- Remove effect when clicking on comarca.
- Add background grey color on mouse over.
- Change typography to Droid Sans.
- Add configuration file parameters (remove old configuration files for environment).

## [7.5.0]
- Background color lock when a comarca is selected.
- Configuration option v3.
- Add text and effects.

## [7.4.0]
- Larger text configuration.

## [7.3.0]
- Integration with Grunt.
- Migration to Node.js.
- Code refactoring.
- SonarCloud fixes.

## [7.2.0]
- Style fixes.

## [7.1.0]
- Add button option configuration.
- Styles for icons.

## [7.0.0]
- Update README.
- Create different configuration option files (v1, v2).
- Beautified all code.
- Code documentation.

## [6.2.0]
- Object-Oriented implementation (refactor).

## [6.1.0]
- Fix responsive design.

## [6.0.0]
- Add Droid Sans Font.
- Change colors.
- Update Raphaël JS and jQuery versions.
- Add Bootstrap.
- Add all buildings.

## [5.2.0]
- Add `onClick` property and `newWindow` (requested functionality).

## [5.1.0]
- Reposition of all the names.
- New screenshot.

## [5.0.0]
- Add Comarca del Moianès (Source image: `Mapa_comarcal_de_Catalunya_v2.svg`).

## [4.1.0]
- Add `touchStart` for tablets (iPad).

## [4.0.0]
- Add Comarca Info box on mouse click.

## [3.1.0]
- New `catalunya-map-path.js`.
- Add colors on mouse hover.

## [3.0.0]
- Add comarca and capital names.

## [2.1.0]
- Debug information and better resize example.

## [2.0.0]
- Resize functionality using [ScaleRaphael](http://www.shapevent.com/scaleraphael/).

## [1.0.0]
- Initial release with the map.