// Current installation guidance and versioned Help share one source receipt.
import build from '@/public/harness-help-static/build.json';
import source from '@/public/harness-help-static/import.json';
import docsInstall from './harness-docs-install.json';

export const HARNESS_PUBLISHED_VERSION = build.published_version;
export const HARNESS_GET_STARTED = '/harness/help/get-started/';
export const HARNESS_PREPARATION = '/harness/help/1-7-0-preparation/';
export const HARNESS_PACKAGE_URL = `https://pypi.org/project/attune-harness/${HARNESS_PUBLISHED_VERSION}/`;
export const HARNESS_QUALIFICATION_URL = `https://github.com/Smart-AI-Memory/attune-harness/blob/v${HARNESS_PUBLISHED_VERSION}/docs/qualification.md`;
export const HARNESS_SOURCE_ROOT = `https://github.com/Smart-AI-Memory/attune-harness/blob/${source.source_commit}`;
export const HARNESS_INSTALL_COMMAND = `uv tool install --python 3.12 'attune-harness==${HARNESS_PUBLISHED_VERSION}'`;
export const HARNESS_RELEASE_NOTICE = `Published: Attune Harness ${HARNESS_PUBLISHED_VERSION}.`;
export const HARNESS_PREPARATION_NOTICE = 'The preparation walkthroughs preserve their original test results.';
export const HARNESS_CURRENT_VERSION = HARNESS_PUBLISHED_VERSION;
export const HARNESS_CURRENT_PACKAGE_URL = HARNESS_PACKAGE_URL;
export const HARNESS_CURRENT_INSTALL_URL = `${HARNESS_GET_STARTED}#install-harness`;

// A published package can advance before the website Help export is ready.
// Keep this release pointer distinct from the retained export receipt.
export const HARNESS_DOCS_INSTALL = docsInstall;
export const HARNESS_DOCS_INSTALL_ROOT = `https://github.com/Smart-AI-Memory/attune-harness/blob/${HARNESS_DOCS_INSTALL.sourceCommit}`;
export const HARNESS_DOCS_INSTALL_URL = `${HARNESS_DOCS_INSTALL_ROOT}/docs/installation.md`;
export const HARNESS_DOCS_RELEASE_RECORD_URL = `${HARNESS_DOCS_INSTALL_ROOT}/docs/release-readiness-${HARNESS_DOCS_INSTALL.version}.md`;
export const HARNESS_DOCS_PACKAGE_URL = `https://pypi.org/project/attune-harness/${HARNESS_DOCS_INSTALL.version}/`;
