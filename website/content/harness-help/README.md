# Harness Help Center publishing bridge

The canonical guides, goals master and controls, release manifest, renderer and walkthrough verification
belong to [attune-harness](https://github.com/Smart-AI-Memory/attune-harness/tree/main/help).
This website publishes a generated static export at `/harness/help/` and keeps
existing topic URLs and heading fragments, including `/harness/help/goals/`.
Do not edit exported HTML or maintain
a second command reference here.

## Published Harness guidance

The export identifies its merged Harness source in `import.json`. The
installation guide at `/harness/help/get-started/` uses the published Harness
package and links to the reporting tutorials. The archive retains previous
installation guides and the 1.7.0 preparation walkthroughs with their original
source and wheel evidence.

The reference version remains 1.5.1 with its original behavior commit. Website
installation and package links use `published_version`. The guide links use the
merged source in `import.json`, shared by both exports. Use the corresponding
[release record](https://github.com/Smart-AI-Memory/attune-harness/releases)
for package provenance and the limits of its platform checks.

## Cutover design

Import an exact committed Harness source, build it without network access, and
retain the source revision, source-file hashes and exported-file hashes. The
website build checks that receipt using Node's standard library. Python-Markdown
is needed only when refreshing the export, not when Vercel builds this website.

Next.js rewrites keep the established public URLs while serving the static files.
The registered topics, overview, scripts, styles, images and evidence records
must resolve. Unknown topic paths must return 404. The receipt check rejects
changed exported bytes and path escapes. The old noindex preparation URL redirects to its immutable
historical record. Source snapshots and their original provenance remain below.

The Harness renderer's twelve-page build, internal-link checks, refusal controls,
reproducibility and published-1.5.0 walkthroughs were checked before this cutover
was prepared. The Next 16.3.8 standalone production build and local HTTP checks served all
twelve pages and their ten supporting payload files, plus the build record, with byte-identical output.
Unknown topics returned 404, and the historical preparation URL returned 308.
All 37 original topic-heading bookmarks remain valid. Browser checks followed
the prominent landing link to the goals page while preserving the public URL.
Learning comes first in its compact navigation. The local worksheet remains
unapproved; its controls and six testing FAQs stay within their owning
disclosures. These are local integration observations;
production deployment, mobile layout and assistive technology remain unchecked.

Rejected alternative: keeping React copies of the guides here would retain two
owners for release-sensitive instructions. A static export leaves a small,
inspectable publishing boundary. Independent hosting can replace that boundary
later without changing who owns the content.

## Refresh the export

From `website/`, with `help/requirements.txt` installed in the Python interpreter
you select:

```sh
node scripts/harness-help-export.mjs import --repo /absolute/path/to/attune-harness --commit FULL_COMMIT_SHA --python /absolute/path/to/python
node scripts/harness-help-export.mjs check
```

The importer reads committed files only. It refuses to replace an existing
export; prepare a fresh destination with `--output` for a subsequent review,
then review the replacement explicitly. No source checkout or retained snapshot
is changed. Before merging the cutover, import from the reviewed **merged Harness
commit**, not an unmerged branch. The receipt names its exact source.

Import only from a trusted local Harness checkout and reviewed commit. The
importer checks the configured GitHub origin, then executes that commit's
renderer. Origin configuration is not source authentication. The offline build
check detects drift against the committed receipt; review of the receipt and
source revision establishes the trust boundary.

## Retained historical evidence

The existing `tutorials-1.3.0.source.md`, `walkthroughs.generated.json`,
`walkthrough-provenance.json` and `next-release.json` retain their original bytes
and evidence boundaries. They are historical inputs, not the current Help Center
source or new 1.5.0 observations. The historical projector remains usable:

```sh
python3 scripts/project-harness-walkthroughs.py --check
```

This source change proposes a website cutover. It does not grant merge,
production publication, account-setting or routing-setting authority.

## Documentation landing page

The primary installation link on /docs uses the Harness release version
and immutable documentation commit in website/lib/harness-docs-install.json.
Update those together after publication is confirmed. From website/, run
`node scripts/check-harness-docs-links.mjs` to verify the package version and
the pinned guide targets before publishing. Keep the retained Help export
labeled with its own version until it can be regenerated from a matching
source. This release check does not run inside Help or add a network
dependency to the installed package.
