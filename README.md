# HADSAN website

## Run it
1. Install Node.js (LTS) from nodejs.org, on a computer.
2. Unzip, open a terminal in the `hadsan` folder.
3. `npm install` then `npm run dev`
4. Open http://localhost:3000

## Turn on the form (once)
Submit the form on your live site, then open the FormSubmit email sent to hassaankada@gmail.com (check spam) and click activate. Submit again to confirm it arrives. No API key is needed, so there is no secret to protect.

## Customize
- Text, contacts, social links, budgets, projects: `lib/site.ts`
- Headline and section headings: `app/page.tsx`
- Colors and buttons: `app/globals.css`
- 3D object: `components/Scene.tsx`

## Publish
Upload the folder to GitHub, then import it at vercel.com.
