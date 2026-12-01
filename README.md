# T.M.H. International School website

React + Vite + Tailwind CSS + React Router.

## Run on your computer

1. Install Node.js 18 or newer from https://nodejs.org
2. Open a terminal in this folder and run:

       npm install
       npm run dev

3. Open the link shown in the terminal (usually http://localhost:5173)

## Change school details (everything is in `.env`)

Open `.env`, edit the value, save, then stop the server (Ctrl+C) and run `npm run dev` again.

| What | .env key |
|---|---|
| Admission session (changes "Admissions are open for ...", news, event dates, age cut-off) | `VITE_ADMISSION_SESSION` e.g. `2028-29` |
| Director / Principal / Chairman / Manager name | `VITE_DIRECTOR_NAME`, `VITE_PRINCIPAL_NAME`, `VITE_CHAIRMAN_NAME`, `VITE_MANAGER_NAME` |
| Phone, WhatsApp, email, office hours | `VITE_PHONE`, `VITE_WHATSAPP_NUMBER`, `VITE_EMAIL`, `VITE_OFFICE_HOURS` |
| Instagram / Facebook / YouTube (empty = icon hidden) | `VITE_INSTAGRAM_URL`, `VITE_FACEBOOK_URL`, `VITE_YOUTUBE_URL` |
| School and hostel address + Google Maps links | `VITE_SCHOOL_ADDRESS`, `VITE_HOSTEL_ADDRESS`, `VITE_SCHOOL_MAP_LINK`, `VITE_HOSTEL_MAP_LINK`, `VITE_MAP_EMBED_URL` |
| Registration and admission fee | `VITE_FEE_REGISTRATION`, `VITE_FEE_ADMISSION` |
| Class-wise annual, monthly and dress fees | `src/data/admissionsData.js` (`FEE_TABLES`) |
| Hostel fees, daily timetable and rules | `src/data/hostelData.js` |
| Email that receives all enquiries | `VITE_QUERY_EMAIL` |

## Email + WhatsApp setup (free, no server)

Every form (home "Request a call back", Contact, Admissions "Apply online" and "Online admission enquiry",
Hostel enquiry, Grievance, newsletter) sends **an email and a WhatsApp message to everyone you list in `.env`**.
Nothing runs on a server of your own: the browser calls two free services directly.

> Why not "Gmail SMTP" directly? A website in the browser cannot open an SMTP connection, and putting a Gmail
> password in frontend code would expose it to every visitor. EmailJS does the Gmail sending for you instead.
> Your Gmail login stays inside EmailJS and never appears in this project.

### A) Email through Gmail (EmailJS, free 200 emails/month)
1. Sign up at https://www.emailjs.com.
2. **Email Services > Add New Service > Gmail** and sign in with the school Gmail. Copy the **Service ID**.
   (Alternative: choose **SMTP server** with `smtp.gmail.com`, port 465, and a Google *App Password*.)
3. **Email Templates > Create New Template**. Set:
   - **To Email**: `{{to_email}}`
   - **Reply To**: `{{reply_to}}`
   - **Subject**: `{{subject}}`
   - **Content** (HTML): `{{{message_html}}}` (three braces). Copy the **Template ID**.
4. **Account > General**: copy the **Public Key**. Under **Security** you can restrict it to your website's domain.
5. Put the three values in `.env` as `VITE_EMAILJS_SERVICE_ID`, `VITE_EMAILJS_TEMPLATE_ID`, `VITE_EMAILJS_PUBLIC_KEY`,
   and list the receivers in `VITE_NOTIFY_EMAILS="a@gmail.com,b@gmail.com"`.

Each receiver counts as one email against the 200/month free quota.

### B) WhatsApp (Green API, free Developer plan)
Green API sends WhatsApp messages from your school's own WhatsApp number (the one you link by QR code).
The free Developer plan has no time limit, but it allows **3 chats in total**. A WhatsApp **group counts as one
chat**, so the trick is to put every admin in one group and send to that group.
1. Create a WhatsApp group (for example "TMH Form Alerts") on the phone that will be linked, and add all admins.
2. Sign up at https://console.green-api.com and create an instance on the free **Developer** plan.
3. Click **Get QR**, then on that phone: WhatsApp > Linked devices > Link a device, and scan the code. Wait for the status "authorized".
4. Copy `idInstance`, `apiTokenInstance` and `apiUrl` into `VITE_GREENAPI_ID_INSTANCE`, `VITE_GREENAPI_TOKEN`, `VITE_GREENAPI_URL`.
5. Find the group id: open `{apiUrl}/waInstance{idInstance}/getChats/{apiTokenInstance}` in a browser tab and copy the `id` that ends in `@g.us`
   for your group. Put it in `VITE_WHATSAPP_RECIPIENTS="120363...@g.us"`.
   (Or list up to 3 phone numbers instead: `VITE_WHATSAPP_RECIPIENTS="919876543210,919812345678"`.)

### After changing `.env`
Restart `npm run dev`, or run `npm run build` again for the live site. `.env` must be present when the site is
built (for GitHub Pages: build locally and upload `dist`, or add the same values as variables in your GitHub Action).

### Good to know
- Keys in `.env` are compiled into the public site. EmailJS public keys are meant for this (restrict them to your domain);
  the Green API token in `.env` can send WhatsApp messages from your linked number, so someone who finds it could send spam from it.
  Use a dedicated school number and regenerate the token in the Green API console if it is misused.
- A visitor can send one form every 15 seconds (basic spam guard) and bots are caught by a hidden field.
- If the EmailJS / WhatsApp values are empty, forms fall back to a plain email to `VITE_QUERY_EMAIL` via FormSubmit.

## Images

All photos are set in one file: `src/config/images.js`. Replace any URL with your own link or with a file
from `public/` (for example `/gallery/annual-day.jpg`). The current photos are temporary samples.

## Change page content

Edit `src/data/schoolData.js` (faculty, facilities, gallery, disclosure documents).
Put PDFs in `public/documents/` and photos in `public/gallery/`.

## Build for hosting

       npm run build

Upload the `dist` folder. On the host, set every page URL to fall back to index.html
(needed for React Router; Netlify and Vercel need a rewrite rule for this).

## New sections (added from the website structure document)

Pages: Admissions (+ printable form), School Facilities, Hostel & Residency (+ printable form),
Beyond Academics, Student Corner, News & Events, Director/Principal messages, Management & Committee,
Download Centre, Grievance Redressal, Parent Portal / Fee Payment / Student Login (coming soon),
Privacy, Terms, Child Protection and Anti-Bullying policies.

Where to edit the content (all in `src/data/`):
- `hostelData.js`   hostel text, diet plan, routine, fees. Set `girlsOperational: true` when the girls' hostel starts.
- `admissionsData.js` eligibility, age, fees, documents, rules, FAQs
- `academicsData.js` academics, facilities, competitive programmes (set `offered: true` ONLY for programmes you run)
- `aboutData.js`    Director/Principal messages (DRAFT text, replace), management, committee
- `activitiesData.js` news, upcoming events, achievements, testimonials (empty = hidden)
- `policiesData.js` policy text (have management / a legal adviser review before publishing)
- `schoolData.js`   gallery, public disclosure and download-centre documents

Any value left as "—" is shown on the site as "To be updated".
Add `VITE_HOSTEL_ADDRESS` in `.env` for the hostel address.

## Home page photos and video (added in v4)
- Real photos are in `public/school/` (3 school photos, 5 classroom photos, admission poster). They are enhanced (brighter, sharper, richer colour).
- The school tour video is `public/video/school-tour.mp4` (poster image: `public/video/school-tour-poster.jpg`).
- All paths are set in `src/config/images.js`. The new home sections (video, gallery, admission poster) are in `src/home/CampusShowcase.jsx`.

## Publish on GitHub Pages (free test link)

1. Create a GitHub repository and push this folder to the `main` branch.
2. On GitHub: **Settings > Pages > Build and deployment > Source: GitHub Actions**.
3. Every push to `main` builds and publishes the site. Open the **Actions** tab to watch it.
4. Your test link: `https://YOUR-USERNAME.github.io/YOUR-REPO-NAME/`

Notes
- Photos, videos and files from `public/` must be written with `asset('/folder/file.jpg')`
  (from `src/config/asset.js`) so they also work under `/YOUR-REPO-NAME/`.
- For your own domain, the base path is `/`: run `npm run build` normally.
