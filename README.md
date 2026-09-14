# Huzaifa Qadeer - Portfolio

Personal portfolio site: profile, skills, projects and a downloadable CV.

Built with Next.js 15 (App Router), React 19, TypeScript and Tailwind CSS v4. Every page is statically prerendered.

## Run locally

```bash
npm install
npm run dev        # http://localhost:3000
```

```bash
npm run build      # production build
npm start          # serve the production build
npm run typecheck  # tsc --noEmit
```

Requires Node 18.18 or newer.

## Editing content

All copy lives in `content/`, not in the components:

- `content/profile.ts` - name, headline, about text, education, experience, photo and CV paths
- `content/projects.ts` - the projects, their media and the system map
- `content/skills.ts` - the skills and stack section

Images, videos and the CV PDF are served from `public/`.

## Structure

```
app/          layout, home page, project pages (projects/[slug]), sitemap, robots, 404
components/   UI components
content/      all site copy and data
public/       photo, project media, CV
```

## Deployment

Deployed on Vercel from the `main` branch. The site URL used for metadata, the sitemap and robots.txt is taken from Vercel's production domain automatically (see `content/site.ts`); set `SITE_URL` to override it.
