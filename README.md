# Film Portfolio Website & Studio CMS

A minimal, English-language cinema portfolio website built with **Next.js (App Router)**, **Tailwind CSS**, **HLS.js**, and a built-in zero-database **Studio CMS (`/admin`)**.

Visual design features a **Deep Forest Green (`#0B221A`)** background with **crisp white (`#FFFFFF`)** typography and condensed Swiss-inspired film titles inspired by *Truecolor Films*.

---

## Features

1. **Fullscreen Film Showcase & Bottom Sliding Switcher (`/`)**
   - Full-viewport cinema stage with a draggable / wheel-scrollable / keyboard-navigable horizontal filmstrip switcher at the bottom.
   - Hovering over any film thumbnail or the main stage automatically plays a muted 5-second preview clip and reveals the film title & metadata.
   - Clicking opens the dedicated full-length screening page.
   - Includes a fullscreen **Archive Index** overlay (`INDEX` in the header or press `I`).
2. **Long-Form Film Screening Page (`/films/[slug]`)**
   - Custom minimal cinema player supporting **Adaptive HLS (`.m3u8`)** via `hls.js` (tuned with sliding memory buffer for smooth **15+ minute** films), direct **MP4**, **YouTube (Unlisted)**, and **Vimeo**.
   - Keyboard shortcuts: `Space` (Play/Pause), `← / →` (±10s), `M` (Mute), `F` (Fullscreen).
   - Displays full synopsis, director's note, credits, festival selections, technical specs, stills gallery, and next-film link.
3. **Matching Resume / CV Page (`/resume`)**
   - Accessible directly from the top-right `RESUME` navigation entry.
   - Same deep-green & white visual language, with direct filmography links to screening pages and a **Download / Print CV** button that formats cleanly to A4 PDF.
4. **Built-In Visual Studio CMS (`/admin`)**
   - Add, delete, and reorder films without touching code.
   - Upload cover posters, stills, and short 5-second preview clips directly from the browser.
   - Edit descriptions, credits, festival awards, technical specs, and all Resume sections.
   - **Dual Persistence Engine**:
     - **Local Development**: Reads & writes `content/portfolio.json` and `public/uploads/` directly (zero configuration required).
     - **Free Cloud Production**: Commits updates straight to your GitHub repository via GitHub API (zero database cost).

---

## Quick Start (Local Preview & Editing)

Requirements: **Node.js 20+**

```bash
npm install
npm run dev
```

Open:
- Portfolio Homepage: `http://localhost:3000`
- Resume Page: `http://localhost:3000/resume`
- Visual CMS Admin: `http://localhost:3000/admin` (unlocked automatically in local dev when `ADMIN_PASSWORD` is empty)

---

## Zero-Cost / Low-Cost Deployment Guide (For Client)

You do **not** need to buy a server or database. Everything can run on free tiers:

### Step 1: Free Website Hosting (Vercel + GitHub) — **$0/month**
1. Create a free [GitHub](https://github.com) account and push this project folder to a **private or public repository**.
2. Create a free [Vercel](https://vercel.com) account (Hobby plan is free forever for personal portfolios) and click **Add New → Project**, then import your GitHub repository.
3. Vercel automatically gives you a free HTTPS URL (`https://your-name.vercel.app`). Later, if you buy a custom domain (~$10/year on Cloudflare Registrar), you can bind it in 1 minute with free SSL.

### Step 2: Enable Online CMS Editing on Vercel — **$0/month**
In Vercel **Project Settings → Environment Variables**, add:

| Variable | Value |
| --- | --- |
| `ADMIN_PASSWORD` | Your chosen login password for `/admin` |
| `ADMIN_SESSION_SECRET` | Any random 32+ character string |
| `GITHUB_TOKEN` | GitHub Fine-Grained Personal Access Token with **Contents: Read and Write** permission on this repo only |
| `GITHUB_REPO` | `your-github-username/your-repo-name` |
| `GITHUB_BRANCH` | `main` |

Redeploy once. Now you can visit `https://your-site.vercel.app/admin`, log in, edit any film/cover/resume, and click **Save & Publish** — changes commit directly to GitHub and update your live site automatically.

---

## Hosting 15+ Minute Films Smoothly on a Tight Budget

Do **not** commit large 15+ minute video files into GitHub/Vercel. Choose one of the two recommended low-cost streaming options below:

### Option A (Best Cinema Quality & Custom Player): **Cloudflare R2 + HLS Adaptive Streaming**
- **Cost**: **Free** for up to **10 GB** storage + **$0 egress/bandwidth fees forever** (beyond 10 GB is only ~$0.015/GB/month).
- **Why HLS?**: Splitting a 15–30 minute film into 4-second adaptive `.ts` chunks (`1080p` + `720p`) guarantees instant startup, smooth seeking to any timestamp, and automatic quality switching on slower connections.
- **How to prepare any 15+ min film in 1 command**:
  1. Install FFmpeg (Windows: `winget install Gyan.FFmpeg` / macOS: `brew install ffmpeg`).
  2. Run our included script:
     - Windows PowerShell:
       ```powershell
       .\scripts\prepare-video.ps1 -InputFile "C:\Films\my-film.mp4" -Slug "my-film" -PreviewStart "00:01:20"
       ```
     - macOS / Linux:
       ```bash
       ./scripts/prepare-video.sh ~/Films/my-film.mp4 my-film 00:01:20
       ```
  3. Create a free **Cloudflare R2** bucket, enable Public Development URL (`pub-xxxx.r2.dev`), and set a CORS policy allowing `GET` / `HEAD` from `*` (or your Vercel domain):
     ```json
     [
       {
         "AllowedOrigins": ["*"],
         "AllowedMethods": ["GET", "HEAD"],
         "AllowedHeaders": ["*"]
       }
     ]
     ```
  4. Upload the generated `prepared-media/my-film/` folder into R2.
  5. Paste the three URLs (`poster.jpg`, `preview.mp4`, `hls/master.m3u8`) into `/admin`.

### Option B (Zero Technical Setup): **YouTube Unlisted + 5s Preview Clip**
- **Cost**: **$0** (unlimited 4K storage & bandwidth).
- Upload your full 15+ minute film to YouTube as **Unlisted**.
- Paste the YouTube URL into **Full Film URL** in `/admin` (the player automatically embeds it cleanly).
- For the homepage hover preview, upload a tiny 5-second muted MP4 clip (`< 2 MB`) directly in `/admin`.

### Option C (Industry Standard Paid): **Vimeo Standard / Bunny Stream**
- If you already have Vimeo, paste the Vimeo URL into **Full Film URL** and a 5s MP4 clip into **Hover Preview Clip**.
- Or use **Bunny Stream** (~$1/month minimum) for one-click cloud HLS transcoding without running FFmpeg locally.
