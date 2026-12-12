# Kidus Biniyam — Personal Portfolio

A responsive, static personal portfolio website built with HTML, CSS and vanilla JavaScript. No build step, framework, or package installation is required.

## 1. Personalize before publishing

Open `site-config.js` and add your public contact details:

```js
window.SITE_CONFIG = {
  email: "you@example.com",
  linkedin: "https://www.linkedin.com/in/your-profile/",
  github: "https://github.com/your-username",
  phone: "+2519XXXXXXXX"
};
```

Leave any value blank to hide that contact method. For the phone field, use the international country code format.

## 2. Run locally

Open `index.html` in a browser. For a local web server, run from this directory:

```bash
python -m http.server 8000
```

Then visit `http://localhost:8000`.

## 3. Deploy to GitHub Pages

1. Create a new GitHub repository, for example `kidus-portfolio`.
2. Upload all files and folders in this project to the repository root.
3. In the repository, open **Settings → Pages**.
4. Under **Build and deployment**, choose **Deploy from a branch**.
5. Select the `main` branch and `/ (root)` folder, then save.
6. GitHub will publish the site and show its URL in the Pages settings.

## 4. Deploy to Vercel

1. Push this project to a GitHub repository.
2. Sign in to Vercel and choose **Add New → Project**.
3. Import the GitHub repository.
4. Keep the framework preset as **Other**. No build command or output directory is needed; the project root is the site root.
5. Click **Deploy**. Vercel will provide a public URL and can redeploy automatically when you push updates.

## 5. Before going public — accuracy checklist

- Add and test your email, LinkedIn, GitHub and/or phone details in `site-config.js`.
- Confirm the current role start date and exact public-facing title.
- Review the project descriptions and ensure the metrics are approved for public disclosure.
- The original uploaded CV contained conflicting overlapping IE Networks dates/titles. This website uses the current role as **Software Solution Presales Engineer, October 2025–Present**, based on the latest employment context, and does not repeat the conflicting duplicate entry.
- The certification list follows the portfolio supplied for this website. “No expiry listed” is not a claim that a credential is lifetime-valid. Microsoft credentials are shown as current through their supplied expiry dates; Lenovo TruScale and Oracle OCI DevOps are shown as expired as of December 2026.
- The uploaded CV also mentions an Oracle Cloud Infrastructure AI Foundations Associate credential, but it was not included in the certification portfolio supplied with this request, so it has not been added to the credential list. Add it only after confirming its exact title and earned date.

## Files

- `index.html` — page structure and portfolio content
- `styles.css` — responsive visual design
- `script.js` — navigation, reveal effects, certification filtering and contact rendering
- `site-config.js` — public contact information
