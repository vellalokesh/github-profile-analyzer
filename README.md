# GitHub Profile Analyzer API

Backend service that fetches public GitHub profile data, computes useful insights, and stores results in **MySQL**.

**Author:** Lokesh Vella  
**Email:** vellalokesh111@gmail.com

## Tech Stack

- **Node.js** + **Express.js**
- **MySQL** (mysql2)
- **GitHub Public API** (third-party)

## Features

- Analyze any public GitHub profile by username
- Stores insights: followers, following, public repos/gists, total stars, total forks, top language, top 5 languages breakdown
- List all analyzed profiles (paginated)
- Get single stored profile
- Refresh/re-analyze existing profile from GitHub
- Optional `GITHUB_TOKEN` for higher API rate limits

## API Endpoints

| Method | Endpoint | Description |
|--------|----------|-------------|
| `GET` | `/api/health` | Health check |
| `POST` | `/api/profiles/analyze/:username` | Fetch from GitHub & store in MySQL |
| `GET` | `/api/profiles` | List all analyzed profiles (`?limit=&offset=`) |
| `GET` | `/api/profiles/:username` | Get one stored profile |
| `PUT` | `/api/profiles/:username/refresh` | Re-fetch from GitHub & update |

## Quick Start

### 1. Clone & install

```bash
git clone https://github.com/YOUR_USERNAME/github-profile-analyzer.git
cd github-profile-analyzer
npm install
cp .env.example .env
```

### 2. Start MySQL (Docker — easiest)

```bash
docker compose up -d
```

Update `.env`:

```env
DB_HOST=localhost
DB_PORT=3306
DB_USER=root
DB_PASSWORD=rootpassword
DB_NAME=github_profile_analyzer
```

### 3. Initialize database

```bash
npm run db:init
```

Or import manually:

```bash
mysql -u root -p < database/schema.sql
```

### 4. Run server

```bash
npm run dev
```

Server: **http://localhost:4000**

### 5. Test

```bash
# Health
curl http://localhost:4000/api/health

# Analyze a profile
curl -X POST http://localhost:4000/api/profiles/analyze/octocat

# List all
curl http://localhost:4000/api/profiles

# Get one
curl http://localhost:4000/api/profiles/octocat
```

## Database Schema

See [`database/schema.sql`](database/schema.sql)

Main table: `analyzed_profiles`

| Column | Description |
|--------|-------------|
| username | GitHub username (unique) |
| public_repos | Public repository count |
| followers | Follower count |
| following | Following count |
| total_stars | Sum of stars across repos |
| total_forks | Sum of forks across repos |
| top_language | Most used language |
| languages_json | Top 5 languages with counts |

## Environment Variables

| Variable | Required | Description |
|----------|----------|-------------|
| `PORT` | No | Server port (default 4000) |
| `DB_HOST` | Yes | MySQL host |
| `DB_PORT` | No | MySQL port (default 3306) |
| `DB_USER` | Yes | MySQL user |
| `DB_PASSWORD` | Yes | MySQL password |
| `DB_NAME` | Yes | Database name |
| `GITHUB_TOKEN` | No | GitHub PAT for 5000 req/hr limit |

## Deploy (Live API)

1. Push to GitHub (public repo)
2. Create free MySQL (e.g. [Aiven](https://aiven.io), [TiDB Cloud](https://tidbcloud.com), or any MySQL host)
3. Deploy on [Render](https://render.com) or [Railway](https://railway.app)
4. Set all env vars + run `database/schema.sql` on your MySQL instance

## Postman Collection

Import: [`docs/postman/GitHub-Profile-Analyzer.postman_collection.json`](docs/postman/GitHub-Profile-Analyzer.postman_collection.json)

## Project Structure

```
src/
├── server.js
├── app.js
├── config/db.js
├── controllers/profileController.js
├── services/githubService.js
├── services/profileService.js
├── routes/
├── middleware/
└── validators/
database/schema.sql
```

## License

MIT
