# Releasing

This SDK releases only when Otari releases: Otari `vX.Y.Z` ships as SDK `X.Y.Z`,
and no SDK version exists that Otari has not released. Releases are automated
with [release-please](https://github.com/googleapis/release-please).

## How a release happens

1. Merge changes to `main` using [Conventional
   Commits](https://www.conventionalcommits.org/) (`feat:`, `fix:`, etc.).
   Merging an ordinary PR does **not** open a release PR; its changes wait for
   the next Otari release.
2. When Otari publishes a release, its codegen workflow opens a regeneration PR
   here that stamps the Otari version into `src/_client/specVersion.ts` and
   carries a `Release-As: X.Y.Z` footer. Once that PR merges, release-please
   opens a single **release PR** for `X.Y.Z` that bumps the version in
   `package.json` and writes `CHANGELOG.md`, including every change merged since
   the last release.
3. The release PR is auto-merged once CI passes. That tags the release and
   creates a GitHub Release.
4. The same workflow run (`.github/workflows/release-please.yml`, gated on
   `release_created`) builds the package and publishes it to npm with
   provenance.

## The Otari release gate

Three places enforce "release only when Otari releases", all through
`.github/scripts/otari-release-gate.sh`, which passes only when the version in
`.release-please-manifest.json` equals the Otari version stamped into the
generated core and `mozilla-ai/otari` has published that release:

- `release-please.yml` opens a release PR only when the generated core on `main`
  is from a published Otari release newer than the last SDK release, and only
  queues auto-merge for a release PR whose version matches it.
- `release-gate.yml` runs the **Release gate** check on release PRs. It is a
  required check, so a release PR for any other version cannot be merged by hand
  either.
- The publish job runs the gate again before anything reaches the registry.

## Configuration

- **Registry:** npm (`@mozilla-ai/otari`, public).
- **Auth:** OIDC trusted publishing. The workflow stores no npm credential. The
  publish job requests `id-token: write`, and npm checks the repository and the
  workflow filename against the package's trusted publisher before issuing a
  credential scoped to that single job. The same token carries npm provenance.
- **Version file:** `package.json` `version` (release-please owns it; do not edit
  it by hand).

The trusted publisher is bound to the workflow **filename**, so renaming
`.github/workflows/release-please.yml` stops publishing until the setting on npm
is updated to match.

Publishing runs inside the release workflow rather than on a `release: published`
trigger because a release created with `GITHUB_TOKEN` does not start further
workflow runs. Splitting it out would need a PAT, which reintroduces the
long-lived secret that trusted publishing removes.

## Prerequisites (one time)

Repository settings:

- Enable **Settings to Actions: "Allow GitHub Actions to create and approve pull
  requests"** so release-please can open its release PR.

Trusted publisher, added under the package's settings on npm:

| Field | Value |
| --- | --- |
| Publisher | GitHub Actions |
| Organization or user | `mozilla-ai` |
| Repository | `otari-sdk-ts` |
| Workflow filename | `release-please.yml` |
| Environment name | leave blank |
| Allowed actions | Allow npm publish |

An environment name set here requires the publish job to declare the same
environment, so leave it blank unless the workflow gains one.

Once a release has published without it, delete the `NPM_TOKEN` repository secret
and revoke the token behind it on npm. Until both are gone a long-lived publish
credential stays live and usable by any workflow in this repository, which is the
risk trusted publishing is adopted to remove.

## If the publish fails

The release tag and GitHub Release already exist, so only the publish needs
repeating. Run the **Release** workflow from the Actions tab using **Run
workflow**, and set the ref picker to the release tag itself (for example
`otari-v0.6.0`) rather than a branch. That publishes the version at that tag
without cutting a new one. Avoid publishing by hand; the automated path keeps
`package.json`, the tag, and the changelog in sync.

Dispatching from a branch is refused. npm builds provenance from the ref the run
was started on rather than from whatever the checkout step pulled, so a run
started on `main` would attest the package to a commit that did not build it.
Because the workflow that runs is the one stored at the chosen ref, only tags cut
after this mechanism landed can be republished this way.

A publish that fails with `E404` on a `PUT` is an authentication failure, not a
missing package. npm answers 404 rather than 403 so it does not reveal whether a
package exists. Check that the trusted publisher still matches the repository and
the workflow filename.

See the gateway's [SDK release coordination and compatibility](https://github.com/mozilla-ai/otari/blob/main/docs/sdk-compatibility.md)
for the cross-repo policy, the spec-version model, and the end-to-end flow.
