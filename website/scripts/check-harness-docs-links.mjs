// Run during a docs release. This is not a runtime network dependency.
import { readFile } from 'node:fs/promises';
import { pathToFileURL } from 'node:url';

export async function checkDocsRelease({ version, sourceCommit }, get = fetch) {
  if (typeof version !== 'string' || !/^\d+\.\d+\.\d+$/.test(version) ||
      typeof sourceCommit !== 'string' || !/^[0-9a-f]{40}$/.test(sourceCommit)) {
    throw new Error('Expected a stable package version and an immutable GitHub commit');
  }

  const raw = `https://raw.githubusercontent.com/Smart-AI-Memory/attune-harness/${sourceCommit}/docs`;
  const paths = ['installation.md', 'cli-guide.md', 'migration.md', `release-readiness-${version}.md`];
  async function required(url) {
    const response = await get(url, { redirect: 'error', signal: AbortSignal.timeout(10000) });
    if (!response.ok) throw new Error(`HTTP ${response.status} for ${url}`);
    return response;
  }

  const [registry, ...documents] = await Promise.all([
    required(`https://pypi.org/pypi/attune-harness/${version}/json`).then((r) => r.json()),
    ...paths.map((path) => required(`${raw}/${path}`).then((r) => r.text())),
  ]);
  if (registry.info?.version !== version || !registry.urls?.length ||
      registry.urls.every((file) => file.yanked)) {
    throw new Error(`PyPI does not confirm an available Harness ${version} release`);
  }
  if (!documents[0].includes(`attune-harness==${version}`) ||
      !documents[3].includes(version)) {
    throw new Error('Pinned installation guide or readiness record does not match the released package');
  }
  if (documents.some((body) => !body.trim())) throw new Error('A documentation target is empty');
  return { version, sourceCommit, documents: paths };
}

if (process.argv[1] && import.meta.url === pathToFileURL(process.argv[1]).href) {
  const metadata = JSON.parse(await readFile(new URL('../lib/harness-docs-install.json', import.meta.url), 'utf8'));
  console.log(JSON.stringify(await checkDocsRelease(metadata), null, 2));
}
