import { fetchAndAnalyzeProfile } from '../services/githubService.js';
import * as profileService from '../services/profileService.js';
import { asyncHandler } from '../middleware/validate.js';

export const analyzeProfile = asyncHandler(async (req, res) => {
  const username = req.params.username.toLowerCase();

  const insights = await fetchAndAnalyzeProfile(username);
  const saved = await profileService.upsertProfile(insights);

  res.status(201).json({
    success: true,
    message: 'Profile analyzed and stored successfully',
    profile: saved,
  });
});

export const refreshProfile = asyncHandler(async (req, res) => {
  const username = req.params.username.toLowerCase();

  const existing = await profileService.getProfileByUsername(username);
  if (!existing) {
    res.status(404);
    throw new Error('Profile not found. Analyze it first using POST /api/profiles/analyze/:username');
  }

  const insights = await fetchAndAnalyzeProfile(username);
  const saved = await profileService.upsertProfile(insights);

  res.json({
    success: true,
    message: 'Profile refreshed from GitHub',
    profile: saved,
  });
});

export const listProfiles = asyncHandler(async (req, res) => {
  const result = await profileService.getAllProfiles({
    limit: req.query.limit,
    offset: req.query.offset,
  });

  res.json({
    success: true,
    ...result,
  });
});

export const getProfile = asyncHandler(async (req, res) => {
  const username = req.params.username.toLowerCase();
  const profile = await profileService.getProfileByUsername(username);

  if (!profile) {
    res.status(404);
    throw new Error(`No analyzed profile found for username: ${username}`);
  }

  res.json({
    success: true,
    profile,
  });
});
