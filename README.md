# Tharusha WickramaArachchi: portfolio

Next.js App Router, TypeScript, Tailwind CSS v4, Framer Motion and one shared WebGL canvas.

```bash
npm install
npm run dev        # http://localhost:3000
npm run typecheck
npm run lint
npm run build && npm run start
```

## Where things live

| Folder                                 | Contents                                                    |
| -------------------------------------- | ----------------------------------------------------------- |
| `data/`                                | All text, links and image lists. Most edits happen here.    |
| `components/sections/`                 | The homepage sections, in the order of `app/page.tsx`       |
| `components/projects/`                 | Project previews, diagrams and simulations                  |
| `components/interactive/`              | Command palette, terminal, lightbox                         |
| `components/shared/`, `layout/`, `ui/` | Cards, navigation, buttons                                  |
| `lib/field/`                           | The particle canvas                                         |
| `public/images/`                       | Web copies of photos and screenshots                        |
| `originals/`                           | Full-resolution photos. Never committed or deployed.        |
| `media/restricted/`                    | Photos waiting for permission. Never committed or deployed. |

`originals/` and `media/restricted/` are ignored by git and Vercel, so keep your own backup of them.

## Editing content

### Credentials: `data/certifications.ts`

Add an object to the list:

```ts
{
  id: "unique-id",
  code: "DP-800",            // optional
  title: "Certification name",
  issuer: "Microsoft",
  icon: "microsoft",         // a name from data/brand-icons.ts
  verificationUrl: null,     // or "https://..."
  badgeImage: "/images/certifications/name.webp",       // optional
  certificateImage: "/images/certifications/scan.webp", // optional
}
```

The verification link only appears when `verificationUrl` is set. DP-800 and AWS Certified Cloud Practitioner are `null` today.

### Projects: `data/projects.ts`

Add an object with `id`, `title`, `category`, `description` and `technologies`. Optional: `highlights` (up to six tags for the homepage), `githubUrl`, `demoUrl`, `images`, `features`.

A project with a `caseStudy` gets a page at `/projects/<id>`. Its artwork is chosen by `id` in `components/projects/project-showcase.tsx` and `case-visual.tsx`, so a new featured project needs a visual added there.

To rename an `id` that is already public, add a redirect in `next.config.mjs`.

### Articles: `data/articles.ts`

The four newest articles come from Medium and DEV and refresh daily, so publishing on either site is enough. `savedArticles` is the fallback when a site cannot be reached; update it now and then.

### Events and photos: `data/events.ts`

1. Convert the photo to WebP. Browsers cannot show HEIC, and phone photos can carry GPS data, so export without metadata.
2. Put it in `public/images/volunteering/<event>/`. Match upper and lower case exactly.
3. Add it to the event's `images` with `alt` text, and `credit` if a photographer took it.

A missing file is skipped with a warning in the build log.

### Restricted photos

The Xelerate stage photos prohibit unauthorised use, so they are published only with the photographer’s agreement. `XELERATE_PHOTOS_APPROVED` in `data/events.ts` is now `true`, so `npm run dev` and `npm run build` copy them from `media/restricted/` into `public/`. Setting it to `false` removes them again.

`media/restricted/` is not uploaded, so run the build locally and include the new files in `public/images/volunteering/xelerate-2025/` in the deployment.

### CV and email

- Add `public/cv.pdf` and the CV links appear.
- Set `email` in `data/profile.ts` and the email links appear.
- Set `availabilityDetail` (the internship line in the contact section) in `data/profile.ts` to `""` once you are no longer looking for an internship.

## Deployment

On Vercel, import the repository with the default settings. The production domain is picked up automatically. On another host, or to force a domain, set:

```bash
NEXT_PUBLIC_SITE_URL=https://your-domain.example
```

It is used for the canonical URL, sitemap and social previews.
