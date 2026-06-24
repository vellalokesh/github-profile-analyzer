import { query } from '../config/db.js';

const mapRow = (row) => ({
  id: row.id,
  username: row.username,
  name: row.name,
  avatarUrl: row.avatar_url,
  bio: row.bio,
  profileUrl: row.profile_url,
  location: row.location,
  company: row.company,
  blog: row.blog,
  twitterUsername: row.twitter_username,
  publicRepos: row.public_repos,
  publicGists: row.public_gists,
  followers: row.followers,
  following: row.following,
  totalStars: row.total_stars,
  totalForks: row.total_forks,
  topLanguage: row.top_language,
  languages: row.languages_json
    ? (typeof row.languages_json === 'string'
      ? JSON.parse(row.languages_json)
      : row.languages_json)
    : [],
  accountCreatedAt: row.account_created_at,
  lastAnalyzedAt: row.last_analyzed_at,
  createdAt: row.created_at,
  updatedAt: row.updated_at,
});

export const upsertProfile = async (profile) => {
  const sql = `
    INSERT INTO analyzed_profiles (
      username, name, avatar_url, bio, profile_url, location, company, blog,
      twitter_username, public_repos, public_gists, followers, following,
      total_stars, total_forks, top_language, languages_json, account_created_at,
      last_analyzed_at
    ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, NOW())
    ON DUPLICATE KEY UPDATE
      name = VALUES(name),
      avatar_url = VALUES(avatar_url),
      bio = VALUES(bio),
      profile_url = VALUES(profile_url),
      location = VALUES(location),
      company = VALUES(company),
      blog = VALUES(blog),
      twitter_username = VALUES(twitter_username),
      public_repos = VALUES(public_repos),
      public_gists = VALUES(public_gists),
      followers = VALUES(followers),
      following = VALUES(following),
      total_stars = VALUES(total_stars),
      total_forks = VALUES(total_forks),
      top_language = VALUES(top_language),
      languages_json = VALUES(languages_json),
      account_created_at = VALUES(account_created_at),
      last_analyzed_at = NOW()
  `;

  const params = [
    profile.username,
    profile.name,
    profile.avatarUrl,
    profile.bio,
    profile.profileUrl,
    profile.location,
    profile.company,
    profile.blog,
    profile.twitterUsername,
    profile.publicRepos,
    profile.publicGists,
    profile.followers,
    profile.following,
    profile.totalStars,
    profile.totalForks,
    profile.topLanguage,
    JSON.stringify(profile.languagesJson || []),
    profile.accountCreatedAt,
  ];

  await query(sql, params);

  return getProfileByUsername(profile.username);
};

export const getAllProfiles = async ({ limit = 50, offset = 0 } = {}) => {
  const safeLimit = Math.min(Math.max(Number(limit) || 50, 1), 100);
  const safeOffset = Math.max(Number(offset) || 0, 0);

  const [rows] = await query(
    `SELECT * FROM analyzed_profiles
     ORDER BY last_analyzed_at DESC
     LIMIT ${safeLimit} OFFSET ${safeOffset}`
  );

  const [countRows] = await query(
    'SELECT COUNT(*) AS total FROM analyzed_profiles'
  );

  return {
    total: countRows[0].total,
    count: rows.length,
    profiles: rows.map(mapRow),
  };
};

export const getProfileByUsername = async (username) => {
  const [rows] = await query(
    'SELECT * FROM analyzed_profiles WHERE username = ? LIMIT 1',
    [username.toLowerCase()]
  );

  if (rows.length === 0) return null;
  return mapRow(rows[0]);
};
