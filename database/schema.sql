-- GitHub Profile Analyzer — MySQL Schema
-- Run: mysql -u root -p < database/schema.sql

CREATE DATABASE IF NOT EXISTS github_profile_analyzer
  CHARACTER SET utf8mb4
  COLLATE utf8mb4_unicode_ci;

USE github_profile_analyzer;

CREATE TABLE IF NOT EXISTS analyzed_profiles (
  id INT UNSIGNED AUTO_INCREMENT PRIMARY KEY,
  username VARCHAR(255) NOT NULL,
  name VARCHAR(255) NULL,
  avatar_url VARCHAR(512) NULL,
  bio TEXT NULL,
  profile_url VARCHAR(512) NULL,
  location VARCHAR(255) NULL,
  company VARCHAR(255) NULL,
  blog VARCHAR(512) NULL,
  twitter_username VARCHAR(100) NULL,
  public_repos INT UNSIGNED NOT NULL DEFAULT 0,
  public_gists INT UNSIGNED NOT NULL DEFAULT 0,
  followers INT UNSIGNED NOT NULL DEFAULT 0,
  following INT UNSIGNED NOT NULL DEFAULT 0,
  total_stars INT UNSIGNED NOT NULL DEFAULT 0,
  total_forks INT UNSIGNED NOT NULL DEFAULT 0,
  top_language VARCHAR(100) NULL,
  languages_json JSON NULL COMMENT 'Top languages with repo counts',
  account_created_at DATETIME NULL,
  last_analyzed_at DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
  created_at DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
  updated_at DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  UNIQUE KEY uk_username (username),
  KEY idx_last_analyzed (last_analyzed_at),
  KEY idx_followers (followers)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;
