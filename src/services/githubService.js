const GITHUB_API = 'https://api.github.com';

const buildHeaders = () => {
  const headers = {
    Accept: 'application/vnd.github+json',
    'User-Agent': 'GitHub-Profile-Analyzer-API',
  };

  if (process.env.GITHUB_TOKEN) {
    headers.Authorization = `Bearer ${process.env.GITHUB_TOKEN}`;
  }

  return headers;
};

const githubFetch = async (path) => {
  const response = await fetch(`${GITHUB_API}${path}`, {
    headers: buildHeaders(),
  });

  if (response.status === 404) {
    const error = new Error('GitHub user not found');
    error.statusCode = 404;
    throw error;
  }

  if (response.status === 403) {
    const error = new Error('GitHub API rate limit exceeded. Add GITHUB_TOKEN to .env');
    error.statusCode = 429;
    throw error;
  }

  if (!response.ok) {
    const error = new Error(`GitHub API error: ${response.status}`);
    error.statusCode = 502;
    throw error;
  }

  return response.json();
};

const fetchAllRepos = async (username) => {
  const repos = [];
  let page = 1;

  while (page <= 5) {
    const batch = await githubFetch(
      `/users/${encodeURIComponent(username)}/repos?per_page=100&page=${page}&sort=updated`
    );

    if (!Array.isArray(batch) || batch.length === 0) break;
    repos.push(...batch);
    if (batch.length < 100) break;
    page += 1;
  }

  return repos;
};

const computeRepoInsights = (repos) => {
  const languageCounts = {};
  let totalStars = 0;
  let totalForks = 0;

  repos.forEach((repo) => {
    totalStars += repo.stargazers_count || 0;
    totalForks += repo.forks_count || 0;

    if (repo.language) {
      languageCounts[repo.language] = (languageCounts[repo.language] || 0) + 1;
    }
  });

  const sortedLanguages = Object.entries(languageCounts)
    .sort((a, b) => b[1] - a[1])
    .slice(0, 5)
    .map(([language, count]) => ({ language, count }));

  const topLanguage = sortedLanguages[0]?.language || null;

  return {
    totalStars,
    totalForks,
    topLanguage,
    languages: sortedLanguages,
  };
};

export const fetchAndAnalyzeProfile = async (username) => {
  const user = await githubFetch(`/users/${encodeURIComponent(username)}`);
  const repos = await fetchAllRepos(username);
  const repoInsights = computeRepoInsights(repos);

  return {
    username: user.login.toLowerCase(),
    name: user.name,
    avatarUrl: user.avatar_url,
    bio: user.bio,
    profileUrl: user.html_url,
    location: user.location,
    company: user.company,
    blog: user.blog,
    twitterUsername: user.twitter_username,
    publicRepos: user.public_repos ?? 0,
    publicGists: user.public_gists ?? 0,
    followers: user.followers ?? 0,
    following: user.following ?? 0,
    totalStars: repoInsights.totalStars,
    totalForks: repoInsights.totalForks,
    topLanguage: repoInsights.topLanguage,
    languagesJson: repoInsights.languages,
    accountCreatedAt: user.created_at ? new Date(user.created_at) : null,
  };
};
