# Deployment (CI/CD)

GitHub Actions builds, checks and deploys the site. The workflows are in [.github/workflows](../.github/workflows).

## Branches

| Branch | Purpose | What happens on push |
|---|---|---|
| `dev` | Day-to-day work | **CI**: typecheck, lint, build, PHP syntax check. Nothing is deployed. |
| `master` | Production; always matches the live site | **Deploy**: the same checks, then the built site is uploaded to the cPanel host over FTPS. |

Every change follows this flow:

1. Work on `dev` (or on a short-lived branch off `dev`) and push. CI runs.
2. When `dev` is ready, open a pull request **dev → master** on GitHub. CI runs again on the pull request.
3. Merge the pull request. The deploy runs, and the site is live within a couple of minutes.

If a check fails, nothing is uploaded and the live site stays as it was. To re-deploy without a code change, open **Actions → Deploy to production → Run workflow**.

## One-time setup

### 1. Create an FTP account in cPanel

In **cPanel → FTP Accounts**, create an account for deployments (for example `deploy@yourdomain`), with its directory set to the account's home folder. Note the FTP server name shown under **Configure FTP Client** (usually `ftp.yourdomain` or the server's hostname).

Use a dedicated account rather than the main cPanel login, so its password can be changed or the account removed without affecting anything else.

### 2. Add secrets and variables on GitHub

In the repository, open **Settings → Secrets and variables → Actions**.

**Secrets** (encrypted, never shown in logs):

| Name | Value |
|---|---|
| `CPANEL_FTP_SERVER` | FTP server name, e.g. `ftp.yourdomain` |
| `CPANEL_FTP_USERNAME` | The FTP account's username, e.g. `deploy@yourdomain` |
| `CPANEL_FTP_PASSWORD` | The FTP account's password |

**Variables** (optional):

| Name | Value |
|---|---|
| `FTP_SERVER_DIR` | Website folder relative to the FTP account's home, ending in `/`. Defaults to `public_html/`. If the FTP account's own directory *is* `public_html`, set this to `./`. |
| `SITE_URL` | The live address, e.g. `https://yourdomain`, shown as a link on each deploy. |
| `VITE_TURNSTILE_SITE_KEY` | Only if you turn on the Cloudflare CAPTCHA for the enquiry form. |

### 3. Protect `master`

In **Settings → Branches → Add branch ruleset** (or *Add rule*), target `master` and turn on:

- **Require a pull request before merging**, so nobody pushes straight to production.
- **Require status checks to pass**, and pick **checks / Typecheck, lint, build** (it appears after CI has run once).
- **Block force pushes**.

Optionally, in **Settings → Environments → production**, add yourself as a **required reviewer**. Each deploy then waits for a click of approval.

### 4. Make `master` the default branch

In **Settings → General → Default branch**, switch to `master`. After that, the old `main` branch can be deleted from **Branches**.

## Notes

- The first deploy uploads every file. Later deploys upload only what changed. The upload tool keeps a small `.ftp-deploy-sync-state.json` file in the website folder to track this; `.htaccess` blocks it from being served.
- The enquiry form keeps its spam-protection records in `.creatnivo-contact/`, outside the website folder. Deploys never touch it.
- FTPS (encrypted FTP) is used. If your host only offers plain FTP, change `protocol: ftps` to `protocol: ftp` in `deploy.yml`, but prefer asking the host to enable FTPS.
