# FileSure | A Company’s Story

An independent assessment prototype that turns the fictional filings of Tarangini Packaging Private Limited into a one-minute company story. It includes an overview, financial trends and an accessible table, a filing timeline, a data quality report, and a searchable source explorer. The bundled JSON is a byte-for-byte copy of the supplied file.

## Run locally

Use Node.js 22.12 or later with npm. Run these commands from the project folder.

```sh
npm ci
npm run dev
```

Open [localhost:3000](http://localhost:3000/) for development. Build the production site with:

```sh
npm run build
```

Next.js exports the site to `out/`. The production app serves static HTML, CSS, JavaScript and the bundled fictional dataset. It needs no server process, runtime APIs, external fonts, authentication or environment variables. The npm registry is used during installation. A local upload is read and processed in the browser and is lost on page reload.

## Implementation

- **Next.js App Router and strict TypeScript** provide one statically exported route. Tailwind loads the styling and utilities. The interface uses local system fonts, Lucide icons and Recharts.
- **`lib/normalize.ts`** uses Zod to validate the dataset and individual filings, checks calendar dates explicitly and converts account values to INR. Raw values and the reported units stay available in the explorer.
- **`lib/pipeline.ts`** is the input boundary for the bundled sample and local uploads. It quarantines invalid rows, matches filing IDs and compares normalized records, then sorts valid filing events by ISO date and filing ID. The timeline presents those events most recent first.
- **`lib/financials.ts`** selects effective accounts, fills the financial-year index, calculates consecutive-year revenue growth and flags anomalies. The overview and narrative read from the resulting model.
- Charts, the explorer, the timeline and the quality report paginate longer series or histories. The upload limits are 5 MiB per file and 20,000 filing rows. A failed upload leaves the current dataset in view.
- The purple-and-white overview puts reported figures and a one-minute filing summary before the financial charts. Amber labels identify figures and filing events that need review.

### Processing order

1. Validate source rows and normalize their dates and amounts. Retain each raw row for inspection.
2. Compare normalized rows that share a filing ID. Send one canonical event per equivalent group to the annual account selector. Keep conflicting rows for the audit and withhold affected years.
3. Select the effective annual accounts from canonical events. Only then evaluate year-over-year changes and possible loan chronology conflicts. A duplicate revision row therefore cannot turn one revised filing into two competing statements.

Processing notes record changes backed by the source, such as deduplication and an explicit revision. A data gap marks missing coverage. Review warnings identify evidence that needs verification. For those warnings, the reported figures and event dates remain available as supplied.

## Sample audit and policies

| Finding | Handling |
| --- | --- |
| `S1081` appears twice in two date formats | Match after date and unit normalization. Retain both raw rows and exclude the duplicate from totals and events. Conflicting IDs are excluded from the timeline and their identifiable account years are withheld. |
| Rupees, lakhs and crores appear in accounts | Scale to INR using powers of ten. Fields ending in `_inr` already use rupees. Unsupported units and invalid amounts quarantine their rows. |
| `S1171` revises `S1166` in FY 2021–22 | A latest statement marked `Revised` must have a strictly later filing date than the other statements. Keep earlier filings as superseded. Withhold figures if the revision is ambiguous or a quarantined or conflicting row could affect the year. |
| FY 2020–21 has no accounts | Use null for revenue and profit, leave chart gaps and skip growth across the gap. Actual reported zero remains zero. |
| `S1190` names the same lender and amount as the later `S1102` | Flag a possible chronology conflict when earlier or same-day registrations cannot account for the repayment count in that lender-and-amount group and a later registration exists. The source lacks a unique loan identifier, so both events remain and the relationship is unresolved. |
| FY 2023–24 revenue drops 98.60% and then rebounds | Keep ₹8.91 lakh in revenue and ₹0.77 lakh in profit as reported. The default rule flags a decline of at least 90% followed by a recovery to at least 10 times the low, across three consecutive years with positive reported revenue. Both comparisons carry the review label. Configure the thresholds in `DEFAULT_ANOMALY_RULE`. |

The sample contains 19 rows and 18 unique IDs, with eight effective account years. The latest and highest reported revenue is ₹11,24,60,000 in FY 2024–25. Profit is ₹1,02,30,000, yielding a 9.10% margin. Growth needs a positive prior-year revenue and figures in consecutive years. Negative profit is a reported loss. The dashboard uses the incorporation filing date as the incorporation milestone because the sample supplies one date field. Annual return coverage depends on the supplied records.

## Performance and limitations

- The filing explorer preformats search terms once per dataset and renders eight filings per page. In one local Node.js 24.14.1 microbenchmark using 20,000 synthetic filings and ten successive ID queries, repeated search formatting took 888 ms. The same queries took 38 ms after a 119 ms one-time index build, with matching result counts. These are isolated search timings. Browser upload, rendering and device performance were outside that measurement.
- The revenue rule flags a specific drop-and-rebound pattern and can miss other anomalies. The loan check uses filing dates and matching lender and amount fields as evidence. It cannot identify a particular loan or establish repayment status.
- Coverage is limited to the supplied records. The project does not verify filings against MCA or infer missing compliance events. The assessment used Edge desktop and responsive emulation. A physical-device or screen-reader audit was outside that review.

## Verification

```sh
npm ci
npm test
npm run lint
npm run typecheck
npm run build
```

The Vitest suite covers the exact sample figures, strict date parsing, duplicate and revision conflicts, account gaps, zero and negative values, ambiguous loans, configurable anomaly detection, invalid input, generic events and the 20,000-row limit.

Release verification used a clean source copy on Windows with Node.js 24.14.1 and npm 11.11.0. Installation, all 32 Vitest tests, ESLint, TypeScript and the production export passed. The exported home page contained the sample company and referenced 11 bundled assets, all present in `out/`. The pinned ESLint 9 release emitted a package-support warning at installation. A Vercel build and public access check are pending deployment.

Microsoft Edge was inspected at 320, 375, 768, 1024 and 1440 px. The evaluator pass checked keyboard feedback on missing chart data, empty and malformed file recovery, a valid empty filing dataset, a long unbroken company name, and paging and search with 20,000 filings.

To review the assessment locally, open the overview, expand the financial table and confirm the FY 2020–21 gap. Search for `S1081` in the filing explorer and open both results to compare original dates and normalized values. Search for `S1171` and `S1166` to check the revision statuses. Tab through the controls and use Escape to close a source dialog. Use responsive emulation at 320, 375, 768, 1024 and 1440 px to check the dashboard and contained table scrolling.

## Publish after approval

### 1. Review the files and push to GitHub

Install Git and the GitHub CLI if needed. On Windows, run `winget install --id GitHub.cli --source winget`, then reopen PowerShell and run `gh --version`. [GitHub CLI installation for Windows](https://github.com/cli/cli/blob/trunk/docs/install_windows.md)

Use the GitHub username and the private commit email shown in [GitHub email settings](https://github.com/settings/emails) in place of the two placeholders below. The GitHub-provided noreply address keeps your personal email out of the public commit.

Run this from the project folder for a first publication:

```powershell
git init -b main
git config user.name "YOUR_GITHUB_USERNAME"
git config user.email "YOUR_GITHUB_NOREPLY_EMAIL"
git add -- .gitignore AGENTS.md README.md app components data lib tests ai-chats/.gitkeep eslint.config.mjs next.config.ts package.json package-lock.json postcss.config.mjs tsconfig.json
git diff --cached --stat
git diff --cached
```

The `ai-chats/` folder is reserved for genuine, unedited Markdown conversation exports. Review each export before staging it. If an export contains private information, secrets or local file paths, keep that export out of the public repository and ask the evaluator how to share it privately. To include a reviewed export, run `git add -- ai-chats/reviewed-export.md` with its actual filename and inspect the staged diff again.

Once the staged files are approved for public release, commit them, sign in through the browser, create the public repository and push `main`. Choose an unused repository name if the one below is taken. [GitHub CLI repository creation](https://cli.github.com/manual/gh_repo_create)

```powershell
git commit -m "Prepare FileSure assessment dashboard"
gh auth login --hostname github.com --git-protocol https --web
gh repo create filesure-company-story --public --source=. --remote=origin --push
gh repo view --web
```

### 2. Deploy to Vercel

The [Vercel import page](https://vercel.com/new) can connect the public GitHub repository and automatically deploy later pushes to `main`. Select **Next.js**, keep the repository root and default output settings, use Node.js 24, and deploy without environment variables. [Vercel Git deployment guide](https://vercel.com/docs/git)

For a terminal deployment instead, run the following from the same project folder. Choose your personal scope and the current directory. Create a new project on first use or link the approved existing project. Keep the detected Next.js settings. [Vercel CLI deployment guide](https://vercel.com/docs/cli/deploy)

```powershell
npx vercel@latest login
npx vercel@latest deploy --prod
```

### 3. Verify the public deployment

Copy the project's **production domain** from Vercel's Domains settings. In Edge InPrivate or another signed-out browser, open that domain and confirm the company overview appears without a sign-in screen. Check the FY 2020–21 chart gap, search for `S1081`, open its source details, and confirm a local sample upload and reset work. Standard Protection can protect preview URLs while leaving the production domain public. [Vercel deployment protection](https://vercel.com/docs/deployment-protection)
