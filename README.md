This is a [Next.js](https://nextjs.org) project bootstrapped with [`create-next-app`](https://nextjs.org/docs/pages/api-reference/create-next-app).

## Getting Started

First, run the development server:

```bash
npm run dev
# or
yarn dev
# or
pnpm dev
# or
bun dev
```

Open [http://localhost:3000](http://localhost:3000) with your browser to see the result.

You can start editing the page by modifying `pages/index.tsx`. The page auto-updates as you edit the file.

[API routes](https://nextjs.org/docs/pages/building-your-application/routing/api-routes) can be accessed on [http://localhost:3000/api/hello](http://localhost:3000/api/hello). This endpoint can be edited in `pages/api/hello.ts`.

The `pages/api` directory is mapped to `/api/*`. Files in this directory are treated as [API routes](https://nextjs.org/docs/pages/building-your-application/routing/api-routes) instead of React pages.

This project uses [`next/font`](https://nextjs.org/docs/pages/building-your-application/optimizing/fonts) to automatically optimize and load [Geist](https://vercel.com/font), a new font family for Vercel.

## Backend integration

- Set the backend API base URL via env: `NEXT_PUBLIC_BACKEND_URL=http://localhost:8000`
- Blogs are now dynamic (fetched from `/api/blog/posts/`) instead of static MDX.
- Dashboards:
  - Login at `/login`
  - Role-based dashboards under `/dashboard` for Admin, Ambassador, and Member
  - Dashboard tabs are stored in the URL's `section` query parameter, so reloading keeps the selected tab. Missing or unsupported sections show the overview; existing role permissions remain unchanged.
  - On the dashboard the navbar account button is avatar-only, because the sidebar already shows the name and role. Its menu still shows the full account details, Dashboard, and Log out; other pages keep the full button.
  - Admin/Ambassador can publish blogs and notices
  - Member, ambassador, and alumni overviews share one set of building blocks (`dashboard-member/sections/OverviewParts.tsx`): slate stat cards, quick actions, activity and task summaries, and blog analytics. Ambassadors see blogs and tasks; alumni see blogs and research, with status bars and recent items. Counts and actions use the existing dashboard data; the analytics empty state is shown only when there are no approved blogs.
  - Member notices, blogs, research, events, gallery, and projects use matching slate panels, compact colored actions, and typography. The ambassador and alumni dashboards reuse the same blog, research, and submission sections with the same styling. Admin panels use corresponding styles. Content actions and permissions are unchanged.
  - Member, ambassador, alumni, and admin content create/edit modals use compact descriptive headers, upload cards, scrollable fields, and fixed action footers. Member event forms group existing details, schedule, location, and registration fields. Gallery upload, preview, and delete confirmation use matching styling, including portalled edit dialogs. Validation, uploads, submission payloads, and existing close behavior remain unchanged.
  - The admin overview uses matching slate cards, colored pending-content badges and quick actions, and consistent analytics panels. Admin enrollment, task, and user-management dialogs share the compact styling while retaining all existing enrollment, moderation, assignment, and role-management controls.
  - Submit Task and My Submissions use matching slate forms, compact actions, status filters, and expandable submission cards. Profile dialogs use responsive upload cards, grouped contact fields, scrollable bodies, and fixed footers. Task validation, status filtering, profile fields, and upload/save behavior are unchanged.
  - Task dropdowns (Select Task, and Assign to User in the admin task dialog) use a themed, keyboard-accessible list showing due dates, status or role, and a search box when there are more than six options. Selected values and required-field validation are unchanged. Admin user cards stack their details and actions on small screens.

## Learn More

To learn more about Next.js, take a look at the following resources:

- [Next.js Documentation](https://nextjs.org/docs) - learn about Next.js features and API.
- [Learn Next.js](https://nextjs.org/learn-pages-router) - an interactive Next.js tutorial.

You can check out [the Next.js GitHub repository](https://github.com/vercel/next.js) - your feedback and contributions are welcome!

## Deploy on Vercel

The easiest way to deploy your Next.js app is to use the [Vercel Platform](https://vercel.com/new?utm_medium=default-template&filter=next.js&utm_source=create-next-app&utm_campaign=create-next-app-readme) from the creators of Next.js.

Check out our [Next.js deployment documentation](https://nextjs.org/docs/pages/building-your-application/deploying) for more details.
