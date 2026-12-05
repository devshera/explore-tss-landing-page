# Changelog

All notable changes to this project are documented here.
Format: [Keep a Changelog](https://keepachangelog.com/en/1.1.0/) · Versioning: [Semantic Versioning](https://semver.org/).

Release rule: every change gets a CHANGELOG entry, a `package.json` version bump, a commit, an annotated tag `vX.Y.Z`, and a push of `main` plus the tag. Bump the `?v=` cache-busting string on `styles.css` / `app.js` in `dist/index.html` whenever either file changes.

## [1.0.0] - 2026-12-05

### Added
- Baseline recovered from the live page at https://tftss.com/explore-tss/ after the original working folder was lost. Every `dist/` file is byte-identical to production (verified by md5 against the live URLs).
- This changelog and version tag `v1.0.0`.

### Changed
- Source was derived from `tss-study-landing-page`; hero heading set to "Study in Malaysia With Full Support" to match production (the older copy read "Study Master's in Malaysia").
- `package.json` name changed from `tss-study-malaysia` to `explore-tss-landing-page`.

### Known
- Page metadata (`canonical`, `og:url`, `og:image`) still points to `/study-in-malaysia/`, as on the live page. Candidate for 1.0.1 if it should point to `/explore-tss/`.
- `dist/index.html` has no `?v=` cache-busting strings yet; add them with the next CSS/JS change.
