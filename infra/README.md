# Hosting the CK Cars site on AWS (S3 + CloudFront)

Everything is created by one CloudFormation template: `infra/ck-cars-site.yaml`.
No separate CloudFront account is needed — it's part of your existing AWS account.

What it creates:

- **Private S3 bucket** for the site files. All public access blocked; only CloudFront can read it (Origin Access Control).
- **CloudFront** in front: HTTPS only, caching, compression, security headers, custom 404 page.
- **CloudFront Function**: old-URL redirects, bare domain → www, and folder addresses (`/our-fleet/`).
- **Contact form**: Lambda + SES, with a hidden spam-trap field, a minimum fill time, and a limit of 5 messages per visitor per hour.
- **Deploy role** for GitHub Actions. GitHub gets short-lived credentials each time — no access keys are stored anywhere.

Typical cost for a site this size: a few pounds a month or less.

---

## Part 1 — Create the stack (10 minutes, once)

1. Download `ck-cars-site.yaml` from GitHub (open the file → **Download raw file**).
2. In the AWS console, check the region (top right) is **Europe (London)**.
3. Search **CloudFormation** → **Create stack** → **With new resources (standard)**.
4. Choose **Upload a template file**, pick `ck-cars-site.yaml` → **Next**.
5. Stack name: `ck-cars-site`. Leave every setting as it is (the domain boxes stay **blank** for now) → **Next** → **Next**.
6. Tick **"I acknowledge that AWS CloudFormation might create IAM resources"** → **Submit**.
7. Wait for **CREATE_COMPLETE** (about 5–10 minutes — CloudFront is the slow part).
8. Open the **Outputs** tab. You need these values in Part 2.

If it fails with "Provider already exists", re-create it with **CreateGitHubOIDCProvider** set to `false`.

## Part 2 — Connect GitHub (5 minutes, once)

In GitHub: **ck-cars-website → Settings → Secrets and variables → Actions → Variables tab → New repository variable**. Add four, copied from the stack Outputs:

| Variable name        | Value from Outputs |
|----------------------|--------------------|
| `AWS_ROLE_ARN`       | DeployRoleArn      |
| `S3_BUCKET`          | S3Bucket           |
| `CF_DISTRIBUTION_ID` | DistributionId     |
| `AWS_REGION`         | Region             |

Then **Actions → Deploy to AWS → Run workflow**. After 2–3 minutes the site is live at the **SiteUrl** output (`https://xxxx.cloudfront.net`). From then on, every change pushed to `main` deploys automatically.

## Part 3 — Turn on the contact form (2 minutes)

The stack asked SES to verify `info@ck-cars.co.uk`. Open that inbox, find the email from Amazon Web Services and click the link. The form then works — while SES is in "sandbox" mode it can only send to verified addresses, which is fine because it only sends to you.

---

## At launch (when the site is signed off)

1. **Certificate**: switch the console region to **US East (N. Virginia)** → Certificate Manager → Request → public certificate for `ck-cars.co.uk` and `www.ck-cars.co.uk`, DNS validation. Add the two CNAME records it shows at your DNS provider. Wait for **Issued**, copy the ARN.
2. **Update the stack** (back in London): CloudFormation → ck-cars-site → Update → Use current template → fill in DomainName `www.ck-cars.co.uk`, ApexDomainName `ck-cars.co.uk`, CertificateArn.
3. **DNS**: point `www` (CNAME) and the bare domain (ALIAS/ANAME, or Route 53 alias) at the **CloudFrontDomain** output.
4. **SES**: the stack verifies ck-cars.co.uk for email — add the three DkimRecord CNAMEs from the Outputs tab at your DNS provider (can be done any time, and stops the "unverified sender" warning).
5. In `src/data/site.js` set `preview: false` so Google can index the site.
6. Delete the Amplify app — it's no longer needed.
7. Keep the old hosting until the new site is tested, then cancel it.

## Changing redirects later

Old-address redirects live in the CloudFront Function inside the template (`REDIRECTS`). Edit the list, then update the stack with the new template file.
