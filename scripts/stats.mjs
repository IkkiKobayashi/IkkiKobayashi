import assert from 'node:assert/strict';
import { readFileSync, writeFileSync } from 'node:fs';

const USERNAME = 'IkkiKobayashi';
const TOP_LANG_COUNT = 5;

export function aggregateLanguages(repoLanguagesList) {
  const totals = new Map();
  for (const langMap of repoLanguagesList) {
    if (!langMap || typeof langMap !== 'object') continue;
    for (const [name, bytes] of Object.entries(langMap)) {
      const value = Number(bytes);
      if (!Number.isFinite(value) || value <= 0) continue;
      totals.set(name, (totals.get(name) ?? 0) + value);
    }
  }

  const grandTotal = [...totals.values()].reduce((sum, v) => sum + v, 0);
  assert(grandTotal > 0, 'No language byte counts returned from GitHub.');

  const sorted = [...totals.entries()].sort((a, b) => b[1] - a[1]);
  const primary = sorted.slice(0, TOP_LANG_COUNT);
  const restBytes = sorted.slice(TOP_LANG_COUNT).reduce((sum, [, v]) => sum + v, 0);

  const rows = primary.map(([name, bytes]) => ({
    name,
    percent: Number(((bytes / grandTotal) * 100).toFixed(2)),
  }));

  if (restBytes > 0) {
    const used = rows.reduce((sum, row) => sum + row.percent, 0);
    rows.push({
      name: 'Others',
      percent: Number(Math.max(0, 100 - used).toFixed(2)),
    });
  } else if (rows.length > 0) {
    const used = rows.slice(0, -1).reduce((sum, row) => sum + row.percent, 0);
    rows[rows.length - 1].percent = Number(Math.max(0, 100 - used).toFixed(2));
  }

  return rows;
}

export function validateStats(data) {
  assert(data && typeof data === 'object', 'Stats payload must be an object.');
  for (const key of ['publicRepos', 'liveApps', 'commitsLastYear', 'activeRepos', 'stars']) {
    assert(
      Number.isInteger(data[key]) && data[key] >= 0,
      `Expected non-negative integer for ${key}`,
    );
  }
  assert(Array.isArray(data.languages) && data.languages.length > 0, 'Expected non-empty languages');
  const seen = new Set();
  for (const row of data.languages) {
    assert(typeof row.name === 'string' && row.name.trim().length > 0, 'Invalid language name');
    const lower = row.name.toLowerCase();
    assert(!seen.has(lower), `Duplicate language entry: ${row.name}`);
    seen.add(lower);
    assert(
      typeof row.percent === 'number' && row.percent >= 0 && row.percent <= 100,
      `Invalid percentage for ${row.name}`,
    );
  }
  const sum = data.languages.reduce((acc, row) => acc + row.percent, 0);
  assert(Math.abs(sum - 100) <= 0.1, `Language percentages must total ~100 (got ${sum})`);
  return data;
}

export function snapshot(previous, nextData, now = new Date()) {
  validateStats(nextData);
  const { updated, ...prevRest } = previous || {};
  if (updated && JSON.stringify(prevRest) === JSON.stringify(nextData)) {
    return previous;
  }
  return { ...nextData, updated: now.toISOString() };
}

async function fetchJson(url, headers = {}) {
  const res = await fetch(url, {
    headers: {
      Accept: 'application/vnd.github+json',
      'User-Agent': 'IkkiKobayashi-profile-updater',
      ...headers,
    },
    signal: AbortSignal.timeout(20000),
  });
  assert(res.ok, `GitHub API returned HTTP ${res.status} for ${url}`);
  return res.json();
}

async function fetchContributions(token) {
  const query = `query($u: String!) {
    user(login: $u) {
      contributionsCollection {
        totalCommitContributions
        totalRepositoriesWithContributedCommits
      }
    }
  }`;
  const res = await fetch('https://api.github.com/graphql', {
    method: 'POST',
    headers: {
      Authorization: `Bearer ${token}`,
      'Content-Type': 'application/json',
      'User-Agent': 'IkkiKobayashi-profile-updater',
    },
    body: JSON.stringify({ query, variables: { u: USERNAME } }),
    signal: AbortSignal.timeout(20000),
  });
  assert(res.ok, `GitHub GraphQL returned HTTP ${res.status}`);
  const payload = await res.json();
  const col = payload?.data?.user?.contributionsCollection;
  if (!col) return null;
  return {
    commitsLastYear: Number(col.totalCommitContributions) || 0,
    activeRepos: Number(col.totalRepositoriesWithContributedCommits) || 0,
  };
}

if (import.meta.main) {
  const token = process.env.GITHUB_TOKEN || '';
  const auth = token ? { Authorization: `Bearer ${token}` } : {};
  const statsPath = new URL('./stats.json', import.meta.url);
  const previous = JSON.parse(readFileSync(statsPath, 'utf8'));

  const repos = await fetchJson(
    `https://api.github.com/users/${USERNAME}/repos?per_page=100&type=owner`,
    auth,
  );
  const publicRepos = repos.filter((r) => !r.fork && !r.private);
  const langMaps = await Promise.all(
    publicRepos.map((repo) => fetchJson(repo.languages_url, auth).catch(() => ({}))),
  );

  const liveApps = publicRepos.filter(
    (repo) => typeof repo.homepage === 'string' && repo.homepage.trim().startsWith('http'),
  ).length;
  const stars = publicRepos.reduce((sum, repo) => sum + (Number(repo.stargazer_count) || 0), 0);
  const languages = aggregateLanguages(langMaps);

  let commitsLastYear = previous.commitsLastYear;
  let activeRepos = previous.activeRepos;
  if (token) {
    const contrib = await fetchContributions(token).catch(() => null);
    if (contrib) {
      commitsLastYear = contrib.commitsLastYear;
      activeRepos = contrib.activeRepos;
    }
  }

  const next = snapshot(previous, {
    publicRepos: publicRepos.length,
    liveApps,
    commitsLastYear,
    activeRepos,
    stars,
    languages,
  });

  writeFileSync(statsPath, JSON.stringify(next, null, 2) + '\n');
  console.log(`Updated stats.json (${next.publicRepos} repos, ${next.liveApps} live apps, ${next.commitsLastYear} commits).`);
}
