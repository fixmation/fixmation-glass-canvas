# Welcome to your Lovable project

## Project info

**URL**: https://lovable.dev/projects/cdf9fe6a-ba79-48aa-9afe-2b092668fdac

## How can I edit this code?

There are several ways of editing your application.

**Use Lovable**

Simply visit the [Lovable Project](https://lovable.dev/projects/cdf9fe6a-ba79-48aa-9afe-2b092668fdac) and start prompting.

Changes made via Lovable will be committed automatically to this repo.

**Use your preferred IDE**

If you want to work locally using your own IDE, you can clone this repo and push changes. Pushed changes will also be reflected in Lovable.

The only requirement is having Node.js & npm installed - [install with nvm](https://github.com/nvm-sh/nvm#installing-and-updating)

Follow these steps:

```sh
# Step 1: Clone the repository using the project's Git URL.
git clone <YOUR_GIT_URL>

# Step 2: Navigate to the project directory.
cd <YOUR_PROJECT_NAME>

# Step 3: Install the necessary dependencies.
npm i

# Step 4: Start the development server with auto-reloading and an instant preview.
npm run dev
```

**Edit a file directly in GitHub**

- Navigate to the desired file(s).
- Click the "Edit" button (pencil icon) at the top right of the file view.
- Make your changes and commit the changes.

**Use GitHub Codespaces**

- Navigate to the main page of your repository.
- Click on the "Code" button (green button) near the top right.
- Select the "Codespaces" tab.
- Click on "New codespace" to launch a new Codespace environment.
- Edit files directly within the Codespace and commit and push your changes once you're done.

## What technologies are used for this project?

This project is built with:

- Vite
- TypeScript
- React
- shadcn-ui
- Tailwind CSS

## How can I deploy this project?

Simply open [Lovable](https://lovable.dev/projects/cdf9fe6a-ba79-48aa-9afe-2b092668fdac) and click on Share -> Publish.

## Can I connect a custom domain to my Lovable project?

Yes, you can!

To connect a domain, navigate to Project > Settings > Domains and click Connect Domain.

Read more here: [Setting up a custom domain](https://docs.lovable.dev/tips-tricks/custom-domain#step-by-step-guide)

## Brand assets

- Replace `public/assets/brand/company-logo.png` with the company logo (transparent PNG recommended). It is used in the site header and footer.
- Replace `public/assets/backgrounds/company-background.png` with wide company background artwork. The previous background has been removed; the home page and service pages load this PNG path.

## Admin content dashboard

The admin dashboard is available at `/admin` to authenticated users with the `admin` role. Before using it, link this project to its Supabase project and apply the database and storage setup:

```sh
supabase db push
```

The migration in `supabase/migrations/` creates the content catalogue, media library, manual payment records, and admin-only row/storage policies. Published software and book listings appear on the public home page. Payment records are for manual invoice tracking only; this project does not integrate an online payment gateway or store card details.

Admin registration checks a server-side Supabase Edge Function secret named `ADMIN_SECRET_KEY`. Choose a strong private value and configure it under **Supabase Dashboard → Edge Functions → Secrets** before using Create Admin. Deploy the `admin-signup` Edge Function after setting the secret. The key is not stored in the repository or available to provide here; never place it in frontend code. Admins sign in from the Admin Login tab at `/auth`.

## Website enquiry emails

Contact, web-application and mobile-app quote, enterprise consultation, and IoT inquiry submissions are sent by the `contact-form-submit` Supabase Edge Function to `info@fixmation.online` using Resend. Before deploying the function:

1. Verify the sending domain and sender address with Resend.
2. Set `RESEND_API_KEY` and `RESEND_FROM_EMAIL` as Supabase Edge Function secrets. `RESEND_FROM_EMAIL` must be a sender verified by Resend, for example `Fixmation Website <website@fixmation.online>`.
3. Deploy the function with `supabase functions deploy contact-form-submit`.

The Resend API key is server-side only and must never be added to frontend code. The function validates inquiry types and fields, escapes submitted values in the HTML email, and uses the submitter's address only as the reply-to address.

The frontend Supabase URL and publishable/anon key are configured at build time with `VITE_SUPABASE_URL` and `VITE_SUPABASE_PUBLISHABLE_KEY`. Set both to the same active Supabase project that hosts the Edge Function and Resend integration in the deployment environment. See `.env.example` for the variable names. Never use a service-role key in the frontend.

The public inquiry function has JWT verification disabled in `supabase/config.toml`, so signed-out visitors can submit requests. Its own input validation and fixed recipient remain enforced. Deploy it to the linked project with `supabase functions deploy contact-form-submit`.
