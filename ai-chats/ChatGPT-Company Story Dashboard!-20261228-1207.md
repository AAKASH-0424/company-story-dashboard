# Company Story Dashboard!

**User:** Anonymous  
**Created:** 12/26/2026 19:17:56  
**Updated:** 12/28/2026 12:04:49  
**Exported:** 12/28/2026 12:07:16  
**Link:** [https://chatgpt.com/c/6b2fc58c-2074-83ee-87fd-85f0f85d384e](https://chatgpt.com/c/6b2fc58c-2074-83ee-87fd-85f0f85d384e)  

## Prompt:
26/12/2026, 19:17:59

**[1The project](https://careers.filesure.in/project)[2Send your work](https://careers.filesure.in/project/send)**

# A company’s story

Thank you for applying to FileSure. This is your take-home project: one task, about 3 hours.

FileSure (filesure.in) holds the official records of every Indian company and LLP: master data, directors, financials, filings and the original MCA documents. A small team builds it with the best AI tools available.

**Use AI. We expect it.** Claude, ChatGPT, Cursor, Copilot, anything you like. We are not testing whether you can work without AI. We are testing how well you work with it: how you prompt it, how you check it, and what you make with it.

There is one task. It takes about 3 hours. Send everything from the [Send your work](https://careers.filesure.in/project/send) tab by **Tuesday, 29 December at 11:59 pm India time**.

## The task: tell a company’s story

Companies file forms every year, and the raw list is hard to read. Build a page that turns one made-up company’s filings into a story a business owner understands in a minute. It should:

- Show what happened to the company, year by year
- Show how revenue and profit changed
- Find the problems hidden in the data, and tell the reader how you handled them
- Make it work as well on a phone as on a laptop

[**Download the filings (JSON)**](https://careers.filesure.in/public/data/filings.json)

Then put the page online on any free host (GitHub Pages, Vercel, Netlify, …).

**Design counts as much as the code.** Design it as if it were going live on filesure.in tomorrow, for CAs, lawyers and business owners. We will judge:

- How clear and pleasant it is to use, the first time, with no instructions
- Layout, typography, spacing and colour
- How it looks and works on a phone as well as on a laptop
- What it shows when the input is empty, wrong, or very long

## What to send

1. **Live link to the page.** It must open for anyone, without signing in.
2. **Code repository.** A public GitHub link, with all your code pushed.
3. **Your full AI chats.** Every conversation you had with AI for this task, unedited. We read them to see how you prompt. For Claude.ai or ChatGPT, share links to the chats, **and also save each chat as a Markdown file (.md)** in a folder named **ai-chats** in your repository. Use a chat-export browser extension: it saves the whole chat as Markdown in one click. We need Markdown, not PDF or screenshots. Open the file and check it shows your own messages in full. Don’t ask the AI to write out the chat for you: that is a rewrite, not the chat. We can’t always open share links, and a chat we can’t read counts as not sent. For Claude Code, Cursor or another editor, export the chat history into that same folder.
4. **A video where you show us your project,** as you would in a live interview. About 5 minutes, 10 at most. How to make it is just below.

**Without the AI chats and the video, the project is not reviewed.**

## The video: show us your project, as you would in a live interview

Imagine we are sitting across from you and we say, “Show us what you built.” Share your screen, turn your camera on, and talk us through it. About 5 minutes is enough, 10 at most.

We’d like to hear the story of your project:

- **What you built.** Open the page and use it, the way a customer would.
- **The decisions you made.** What did you choose, and why? What did you decide against?
- **How you steered the AI.** What did you ask for, and where did you have to change its direction?
- **What the AI got wrong.** Show us a real example.
- **How you fixed it.** How did you notice, and what did you do?

**Talk to us, don’t read to us.** In an interview you wouldn’t read your answers from a page, so please don’t do it here, and don’t ask AI to write a script. A few points on paper are fine. So are pauses, small mistakes and simple English. You built this, so nobody can explain it better than you.

**If you read from a script, we can’t take your project forward, because we can’t tell what you understand.**

## The next round: live, with your AI tools

If we shortlist you, we meet for 30 minutes on a video call. You share your screen, and we ask you to change something in your own page, live, using whatever AI tools you like, while you talk us through it.

## What we look at

- **Does it work?** We know every problem we put in the data. We’ll check which ones you found.
- **Is it well designed?** Would a first-time visitor understand it and enjoy it?
- **How do you prompt?** Clear asks, good context, steering the AI when it goes wrong, not just accepting its first answer.
- **Do you understand what you built?** Can you explain it simply?

## Response:
26/12/2026, 19:18:00 · gpt-6-2

Macha, இது FileSure company-oda **AI-assisted development take-home assessment**\. Unakku நல்ல opportunity da. Coding மட்டும் இல்லாமல், AI tools use பண்ணி ஒரு real-world problem-ah எப்படி solve பண்ற, design பண்ற, verify பண்ற என்பதையும் check பண்றாங்க.

## 1\. என்ன project பண்ணணும்?

அவங்க கொடுத்த `filings.json` file-la ஒரு company-oda raw data இருக்கும். அதை ஒரு professional, interactive **Company Story Dashboard** ஆக மாற்றணும்.

Dashboard பார்த்த ஒரு business owner ஒரு நிமிஷத்துல அந்த company-oda financial performance மற்றும் history புரிஞ்சுக்கணும்.

## 2\. நம்ம website எப்படி இருக்கலாம்?

## Company Story

Illustrative dashboard concept - sample data only

---

Annual revenue

# ₹2.40 Cr

↑ 20% YoY

Net profit

# ₹32 L

↑ 28% YoY

**Financial performance**

---

**Company journey**

1. 2021 - Company incorporated
2. 2022 - First annual financial filing
3. 2023 - Director appointment
4. 2024 - Business expansion
5. 2025 - Revenue growth

---

**Data quality report**

Duplicate records

Removed

Missing financial values

Flagged

Invalid dates

Flagged

இது ஒரு sample concept மட்டும்தான். Actual JSON file analyse பண்ண பிறகுதான் real values, events, data errors என்னனு தெரியும்.

## 3\. Technology stack

உனக்கு ஏற்கனவே CortexOps project-la Next.js experience இருக்கிறதுனால அதையே பயன்படுத்தலாம்.

| Technology | Purpose |
|--------|--------|
| Next.js | Website development |
| TypeScript | Data processing |
| Tailwind CSS | Professional UI design |
| Recharts | Revenue and profit charts |
| Lucide Icons | UI icons |
| Zod | Data validation |
| GitHub | Source code |
| Vercel | Free deployment |

இந்த project-ku backend, database, paid AI API எல்லாம் பெரும்பாலும் தேவையில்லை.

## 4\. முக்கியமான விஷயம் - Data cleaning

அவங்களே intentionally data-la problems வச்சிருக்காங்க. நம்ம check பண்ண வேண்டியவை\:

- Duplicate filings
- Missing values
- Incorrect date formats
- Invalid financial values
- Conflicting financial records
- Incorrect chronological order
- Inconsistent financial units
- Empty or malformed JSON
- Very large datasets

Actual data-la எந்த problems இருக்குனு கண்டுபிடிச்சு, அதை எப்படி handle பண்ணோம்னு website-laye காட்டணும். Missing values-ah zero என்று assume பண்ணக்கூடாது.

## 5\. Three-hour development plan

## 6\. Submission checklist

## FileSure submission

/ completed

---

**Deadline: 29 December 2026, 11:59 PM IST**

**முக்கியமா\:** இந்த chat-ஐ delete பண்ணாத. இதையும் Markdown format-la export பண்ணி submit பண்ணணும். Video-ku script எழுதாமல், நம்ம பண்ணின project-ah புரிஞ்சு explain பண்ணணும்.

## 7\. நம்ம இப்போ என்ன பண்ணலாம்?

முதலில் JSON data முழுவதையும் analyse பண்ணுவோம். அப்புறம் ஒவ்வொரு module-ah build பண்ணி, test பண்ணி, உனக்கும் புரியுற மாதிரி explain பண்ணுவோம். ஏன்னா next round-la live coding பண்ண சொல்லுவாங்க.

[Start FileSure project]

## Prompt:
26/12/2026, 19:18:46

![image(5).webp](https://chatgpt.com/backend-api/estuary/content?id=file_000000003594921195e9fb14f30ddd2b&fn=image%285%29.webp&cd=attachment&ts=499566&p=fs&cid=1&sig=cf03dc1fe292707da076c67000f48093b2a48e6fff5b82b3c4931e457f32465c&v=0)

## Response:
26/12/2026, 19:18:48 · gpt-6-2

Macha, screenshot-la submission requirements clear-ah இருக்கு. **December 29, night 11:59 PM** தான் deadline. நமக்கு இன்னும் 3 days இருக்கு.

| Date | நம்ம செய்ய வேண்டியது |
|--------|--------|
| Dec 26 - இன்று | JSON analysis, data cleaning, UI design |
| Dec 27 - நாளை | Website development, testing, deployment |
| Dec 28 | AI chat export, video recording, final submission |
| Dec 29 | Emergency backup time |

Deadline வரைக்கும் wait பண்ணாமல் 28th-யே submit பண்ணிடலாம்.

**இப்போ Step 1: Dataset analysis.**

[careers.filesure.in](https://careers.filesure.in/public/data/filings.json?utm_source=chatgpt.com)

இந்த JSON file-ah download பண்ணி இங்க upload பண்ணு da. அதுல என்ன data இருக்கு, என்னென்ன hidden errors இருக்கு, எப்படி clean பண்ணணும்னு முதலில் கண்டுபிடிப்போம்.

அதுக்கப்புறம் VS Code-la project create பண்ணுறதுல இருந்து deployment வரைக்கும் step by step போவோம். நீயே புரிஞ்சு build பண்ணுற மாதிரி செய்வோம். அது next round interview-க்கும் உதவும்.

## Prompt:
26/12/2026, 19:24:56

**macha ennaku prompt ah thada nee full ah analyse pannitu enaku tha full instrection aparam prompt implementation plan la sollu also they get a data for that project i add in that checck that also create a perfect macha also i submit my ai chat to company so make good prompt**

[Attachment: filings.json]

## Response:
26/12/2026, 19:24:56 · gpt-6-2

> **Calculated Accounts filings revenue and profit**
>
> 
>
> **Calculating Accounts filings revenue and profit**
>
>
> **Worked**
>
> 
>
> Worked for 13s

Macha, இந்த FileSure assessment-க்கு கொடுத்த `filings.json` dataset-ஐ analyse பண்ணி, அதற்கு ஏற்ற மாதிரி professional master prompt, implementation plan, data validation rules, UI design instructions எல்லாமே தயார் பண்ணலாம்.

அவங்க நம்ம AI chats-யும் review பண்ணுவாங்க என்பதால், வெறுமனே "Build a beautiful website" என்று prompt கொடுக்கக்கூடாது. ஒரு developer எப்படி requirements analyse பண்ணி, technical decisions எடுத்து, AI output-ஐ verify பண்ணுவாரோ அந்த மாதிரி நம்ம approach இருக்கணும்.

**நம்ம முக்கியமான goal\:** ஒரு அழகான website மட்டும் இல்லாமல், financial data-ஐ தவறாக interpret பண்ணாத, நம்பகமான, production-quality company intelligence dashboard உருவாக்கணும்.

# 1\. Dataset analysis

Company name: **Tarangini Packaging Private Limited**

இது ஒரு fictional company. Dataset-ல் இருக்கும் financial figures மற்றும் company information அனைத்தும் assessment-க்காக உருவாக்கப்பட்டவை.

Company incorporation date: 11 July 2016.

Total raw filings

# 19

Unique filing IDs

# 18

Latest reported revenue

# ₹11.246 Cr

Latest reported profit

# ₹1.023 Cr

## 2\. Actual hidden problems கண்டுபிடிச்சிருக்கேன்

நான் JSON file-ஐ Python மூலமாகவும் inspect பண்ணியிருக்கேன். இதில் கீழே இருக்கிற முக்கியமான data quality problems கண்டுபிடிக்கப்பட்டுள்ளன.

| Problem | Actual data | எப்படி handle பண்ணணும்? |
|--------|--------|--------|
| Duplicate filing | S1081 இரண்டு முறை இருக்கு | Date normalize செய்து duplicate remove |
| Mixed date formats | `29/10/2019`, `2019-10-29` | ISO format conversion |
| Mixed financial units | Rupees, lakhs, crores | அனைத்தையும் INR-க்கு convert |
| Missing financial year | 2020-21 accounts இல்லை | Missing data என்று காட்டணும் |
| Revised accounts | S1166, S1171 | Revised filing பயன்படுத்தணும் |
| Impossible loan chronology | Loan repayment before registration | Flag செய்யணும்; date மாற்றக்கூடாது |
| Suspicious financial value | 2023-24 revenue ₹8.91 lakh | Possible anomaly என்று flag செய்யணும் |
| Unsorted filings | Filing dates chronological order-ல் இல்லை | Date அடிப்படையில் sort |
| Negative profits | 2016-17, 2019-20 | Actual loss ஆக காட்டணும் |

fileciteturn0file0L17-L164

### முக்கியமான anomaly 1 - Duplicate filing

**S1081**

29/10/2019

Revenue: ₹214.7 L

Profit: ₹18.2 L

**S1081**

2019-10-29

Revenue: ₹214.7 L

Profit: ₹18.2 L

**One canonical filing**

S1081 · 2019-10-29

Duplicate excluded from calculations

இரண்டு records-ம் ஒரே filing. Date format மட்டும் வேற. Normalize பண்ணாமல் duplicate check பண்ணினால் இந்த problem miss ஆகலாம். fileciteturn0file0L57-L72

### முக்கியமான anomaly 2 - Revised accounts

FY 2021-22-க்கு இரண்டு accounts இருக்கு.

|  | Original | Revised |
|--------|--------|--------|
| Filing ID | S1166 | S1171 |
| Filed date | 27 Oct 2022 | 15 Dec 2022 |
| Revenue | ₹402.9 L | ₹412.9 L |
| Profit | ₹31.5 L | ₹29.8 L |

Latest revised accounts-ஐ chart மற்றும் financial summary-க்கு பயன்படுத்தணும். Original filing-ஐ audit history-ல் retain பண்ணணும். இரண்டு values-ஐயும் add பண்ணக்கூடாது. fileciteturn0file0L106-L122

### முக்கியமான anomaly 3 - Loan repayment date

1. **30 June 2019**
   
   Loan repaid - ₹1.2 crore
2. **20 January 2020**
   
   Loan registered - ₹1.2 crore

**Potential chronology conflict**

Matching lender and amount, but repayment predates registration. The relationship cannot be confirmed from the available records.

AI தானாக date-ஐ correct பண்ணக்கூடாது. இது possible inconsistency என்று மட்டும் காட்டணும். Outstanding loan balance-ஐ உறுதியாக சொல்ல முடியாது. fileciteturn0file0L75-L80fileciteturn0file0L125-L130

### முக்கியமான anomaly 4 - Suspicious revenue drop

2023-24 revenue சுமார் 98.6% குறைந்து, அடுத்த வருடம் மிகப்பெரிய growth காட்டுது.

ஒருவேளை `lakhs` என்பதற்கு பதிலாக `crores` இருக்க வேண்டியிருக்கலாம். ஆனால் அதற்கு நம்மிடம் evidence இல்லை.

அதனால் ₹8.91 lakh என்ற original reported value-ஐ retain பண்ணி, **Possible unit or reporting anomaly - verification required** என்று warning காட்டணும். fileciteturn0file0L133-L164

# 3\. Expected financial output

Data cleaning முடிந்த பிறகு நம்ம website இந்த values-ஐ தான் காட்டணும்.

| Financial year | Revenue (₹ L) | Profit (₹ L) |
|--------|--------|--------|
| 2016-17 | 18.40 | \-3.10 |
| 2017-18 | 96.40 | 4.10 |
| 2018-19 | 214.70 | 18.20 |
| 2019-20 | 198.30 | \-22.60 |
| 2020-21 | Missing | Missing |
| 2021-22 | 412.90 | 29.80 |
| 2022-23 | 638.00 | 54.00 |
| 2023-24 | 8.91 ⚠️ | 0.77 |
| 2024-25 | 1124.60 | 102.30 |

fileciteturn0file0L17-L164

## Revenue trend

Reported values normalized to ₹ lakh

---

## Profit and loss trend

Profit

Loss

Missing year-ஐ chart-ல் zero ஆக காட்டாமல் gap ஆக காட்டுவது முக்கியம்.

# 4\. Website design concept

FileSure-oda existing brand purple colour-ல் இருக்கு. அதனால் அந்த brand identity-க்கு match ஆக design பண்ணலாம்.

## ▦ FILESURE

Company intelligence

Company overview / Financial story

## Tarangini Packaging Private Limited

Incorporated 11 July 2016 · Fictional company

2016-2025 filing history

Data requires review

---

The company at a glance

The story in 60 seconds

The company began with a loss in FY 2016-17 and reported its highest revenue in FY 2024-25. One financial year is missing, and the sharp FY 2023-24 decline requires verification.

**Financial journey**

₹ lakh

**Company milestones**

**Data quality &amp; transparency**

Review duplicates, revisions, missing records and unresolved anomalies.

---

View original filings

Proposed visual design using actual dataset values. This is a design concept, not a deployed website.

### Design system

| Element | Specification |
|--------|--------|
| Primary colour | `#9953AD` |
| Background | `#F7F8FA` |
| Card background | `#FFFFFF` |
| Primary text | `#172033` |
| Secondary text | `#64748B` |
| Positive values | `#15803D` |
| Negative values | `#DC2626` |
| Warning | `#D97706` |
| Typography | Inter / Geist |
| Border radius | 8-12px |
| Style | Minimal, professional, financial SaaS |

Avoid excessive gradients, glassmorphism, unnecessary animations, glowing buttons and oversized headings. இது CA, lawyers, business owners பயன்படுத்துற website மாதிரி இருக்கணும்.

---

# 5\. Master prompt - Copy and paste into Cursor or Claude Code

இந்த prompt-ஐ use பண்ணும்போது `filings.json` file-ஐ project folder-ல் add பண்ணிடு. Coding AI-க்கு முழு context-ம் கிடைக்கும்.

**standard: **

# Project: FileSure - A Company's Story

## Role

Act as a senior frontend engineer, financial data engineer, product designer, and quality assurance engineer. Help me implement a production-quality company intelligence dashboard for the FileSure take-home assessment.

Work collaboratively with me. Explain important technical decisions, challenge incorrect assumptions, and make the implementation understandable enough for me to modify it independently during a live interview.

## 1. Assessment context

FileSure provides Indian company and LLP information, including company master data, directors, financial statements, filings, and original MCA documents.

The assessment requires a responsive web page that transforms a fictional company's raw filings into a clear, trustworthy story that a business owner can understand within one minute.

The evaluation criteria are:

- Functional correctness.
- Detection and handling of hidden data problems.
- Financial accuracy.
- Professional visual design.
- First-time user experience.
- Mobile responsiveness.
- Empty, invalid, and very large input handling.
- Effective AI-assisted development.
- My understanding of the implementation.

The intended development time is approximately three hours. Prioritize meaningful functionality and reliability over unnecessary complexity.

## 2. Source of truth

Use the provided `filings.json` file as the authoritative source.

Company: Tarangini Packaging Private Limited.

All company information and financial figures are fictional.

Never invent company information, financial figures, directors, filing events, explanations for business performance, or missing records.

Do not hardcode the dashboard's financial values. Derive them programmatically from the input dataset.

Keep the original JSON unchanged.

Before writing implementation code:

1. Inspect the entire JSON file.
2. Identify its structure, filing types, optional fields, and inconsistencies.
3. Produce a concise data audit.
4. Compare your findings against the known issues below.
5. Identify any additional issues supported by the actual data.
6. Present the proposed implementation plan and wait for my approval.

## 3. Technology stack

Use:

- Next.js with App Router.
- TypeScript with strict type checking.
- Tailwind CSS.
- Recharts for financial charts.
- Lucide React for icons.
- Zod or an equally appropriate runtime validation approach.
- Vitest for data processing unit tests.
- npm for package management.
- GitHub for version control.
- Vercel for public deployment.

Use stable, mutually compatible package versions.

Prefer a client-side or statically deployable architecture. No backend, database, authentication, external financial API, paid AI service, or environment secrets are required unless you can demonstrate a genuine need.

Do not introduce unnecessary dependencies.

## 4. Data processing architecture

Create a deterministic, testable data processing pipeline:

Raw JSON → Schema validation → Date normalization → Unit normalization → Duplicate detection → Revision resolution → Financial-year indexing → Anomaly detection → Financial summaries → UI view models.

Separate data processing from presentation components.

The same pipeline must work for the bundled dataset and any supported replacement dataset.

### 4.1 Runtime validation

Validate the root JSON structure and filing records.

Support the observed filing types:

- Incorporation
- Accounts
- Annual return
- Share allotment
- Loan registered
- Loan repaid
- Director joined
- Director left

Allow legitimate optional fields.

Do not treat a null financial year on a non-financial event as an error.

Reject malformed root structures gracefully.

When individual records are invalid, quarantine them with an explanation instead of crashing the entire dashboard.

Preserve unknown filing types when their basic structure is valid, using a generic filing presentation.

### 4.2 Date normalization

Support:

- YYYY-MM-DD
- DD/MM/YYYY

Convert valid dates into canonical ISO date strings.

Validate actual calendar dates, including leap years.

Do not rely on ambiguous JavaScript Date parsing.

Sort filing events chronologically using normalized filing dates and a deterministic tie-breaking rule.

Preserve the original date for audit purposes.

### 4.3 Duplicate detection

The supplied dataset contains filing ID S1081 twice, with equivalent dates represented in different formats.

Normalize dates before duplicate detection.

Recognize semantically identical records and retain one canonical record.

Record the duplicate exclusion in the data quality report.

If the same filing ID contains conflicting substantive information, flag the conflict rather than silently choosing or merging values.

Never double-count duplicate filings.

### 4.4 Financial unit normalization

The dataset uses rupees, lakhs, and crores.

Convert monetary amounts into a common INR representation:

- Rupees × 1
- Lakhs × 100,000
- Crores × 10,000,000

Fields explicitly named with an `_inr` suffix are already in rupees.

Do not apply the account unit multiplier to these fields.

Preserve the original value and original unit.

Use Indian number formatting in the UI.

Keep full numerical precision internally and round only for presentation.

Flag unknown units or invalid monetary values instead of guessing.

### 4.5 Revised financial accounts

FY 2021-22 contains two accounts:

- S1166: revenue 402.9 lakh, profit 31.5 lakh.
- S1171: revenue 412.9 lakh, profit 29.8 lakh, explicitly marked Revised.

Use S1171 as the effective financial record for this year.

Preserve S1166 in the filing history as superseded.

Do not sum original and revised statements.

Do not assume that every later filing is automatically a valid revision. If multiple conflicting accounts exist without clear revision evidence, flag the conflict and explain the selection policy or withhold the affected summary.

### 4.6 Missing financial years

FY 2020-21 is absent from the supplied accounts.

Generate a continuous financial-year sequence between the earliest and latest available account years.

Represent missing years with null values.

Never substitute zero or interpolate missing financial results.

Show visible chart gaps and a clear missing-data message.

Distinguish missing values from genuine reported zero values.

### 4.7 Loan chronology anomaly

The dataset includes:

- S1102: loan registered on 20 January 2020, Sample Bank, INR 12,000,000.
- S1190: loan repaid on 30 June 2019, Sample Bank, INR 12,000,000.

Detect the possible chronology conflict.

The lender and amount match, but the dataset does not establish a unique loan relationship.

Preserve both records and their original dates.

Do not claim that the loan is conclusively repaid, outstanding, or fraudulent.

Display an unresolved warning explaining the evidence and limitations.

### 4.8 Suspicious financial changes

FY 2023-24 reports revenue of 8.91 lakh and profit of 0.77 lakh.

The previous financial year reports revenue of 638 lakh, while the following year reports 1124.6 lakh.

Identify the unusually large decline and subsequent rebound.

Use a documented, configurable anomaly detection rule. Do not hardcode detection exclusively to this financial year.

Treat the reported unit and figures as authoritative until verified.

Do not silently change lakhs to crores.

Display the original values and flag a possible reporting or unit inconsistency.

Distinguish confirmed processing issues from unresolved business-data anomalies.

### 4.9 Financial calculations

Calculate:

- Latest available annual revenue.
- Latest available annual profit.
- Profit margin.
- Year-over-year revenue growth where comparable consecutive-year data exists.
- Revenue and profit trends.
- Highest reported annual revenue.

Handle zero denominators, missing years, negative profits, and anomalous inputs safely.

Avoid misleading profit growth percentages when a company moves between profit and loss.

Label anomalous growth comparisons appropriately.

Do not calculate misleading growth across missing financial years.

Negative profits are legitimate financial losses, not invalid data.

Do not infer causation between financial changes and corporate events.

## 5. Expected baseline results

Use the following values as test expectations, not hardcoded UI data.

The source dataset contains 19 raw filings and 18 unique filing IDs.

Effective financial accounts, expressed in INR lakh:

| Financial year | Revenue | Profit |
|---|---:|---:|
| 2016-17 | 18.4 | -3.1 |
| 2017-18 | 96.4 | 4.1 |
| 2018-19 | 214.7 | 18.2 |
| 2019-20 | 198.3 | -22.6 |
| 2020-21 | null | null |
| 2021-22 | 412.9 | 29.8 |
| 2022-23 | 638 | 54 |
| 2023-24 | 8.91 | 0.77 |
| 2024-25 | 1124.6 | 102.3 |

Expected latest reported revenue: INR 112,460,000.

Expected latest reported profit: INR 10,230,000.

Expected latest reported profit margin: approximately 9.10%.

There should be eight effective annual account records, with one missing year in the nine-year financial sequence.

If your calculated output differs, investigate the reason before proceeding.

## 6. Product and UI requirements

Design a professional financial intelligence product for chartered accountants, lawyers, and business owners.

The page should communicate the company's story within 60 seconds without requiring instructions.

### Section A - Company overview

Display:

- Company name.
- Incorporation date, if available.
- Latest available financial year.
- Filing history range.
- Fictional-data disclaimer.
- Latest reported revenue.
- Latest reported profit.
- Profit margin.
- Unique filing count.

Do not invent a CIN, registered address, compliance status, company status, or other unavailable metadata.

### Section B - The story in 60 seconds

Create a concise, deterministic narrative generated from processed data.

Explain the company's financial journey, major milestones, periods of loss, latest financial performance, and important data limitations.

Use plain business English.

Avoid unsupported causal claims, financial advice, or invented business explanations.

Make it clear that the summary is based on available filings.

### Section C - Financial performance

Create two readable charts:

1. Revenue trend.
2. Profit and loss trend.

Requirements:

- Chronological financial-year axis.
- Consistent and clearly labelled monetary units.
- Responsive sizing.
- Accessible tooltips.
- Missing-year gaps.
- Clearly distinguish profit and loss.
- Highlight suspicious reported values without changing them.
- No misleading axis scaling.
- An accessible financial table as an alternative to charts.

Where appropriate, display amounts in Indian lakh and crore notation.

### Section D - Company journey

Create a year-by-year timeline that includes:

- Incorporation.
- Financial account filings.
- Annual returns.
- Share allotments.
- Director changes.
- Loan-related events.
- Revised filings.

Clearly distinguish filing date from financial year.

Use understandable event titles and concise descriptions.

Keep filing IDs available for traceability.

Provide filtering or progressive disclosure if the timeline becomes long.

Do not present missing annual returns as proven non-compliance.

### Section E - Data quality and transparency

Make this a first-class feature rather than a hidden developer log.

For each issue, display:

- Issue category.
- Affected filing ID or financial year.
- What was detected.
- How it was handled.
- Whether it is resolved or requires verification.

Include:

- Duplicate exclusion.
- Date normalization.
- Unit normalization.
- Revised accounts.
- Missing financial year.
- Loan chronology conflict.
- Suspicious financial changes.
- Invalid or unsupported input records, when present.

Do not inflate the issue count by treating every normal transformation as a separate warning.

Separate informational processing notes from actual unresolved anomalies.

Provide access to the original and normalized record details.

### Section F - Filing explorer

Provide a compact, searchable filing history.

Include filing type, filing date, financial year where applicable, filing ID, and record status.

Support filtering by filing type.

Use pagination or progressive rendering for large datasets.

Show original and revised records with appropriate status labels.

Provide a clear no-results state.

### Section G - Dataset input

Load the supplied dataset by default so the evaluator sees the completed company story immediately.

Optionally allow a local JSON file upload and a reset-to-sample action.

Do not transmit uploaded financial data to external services.

Handle:

- Empty files.
- Invalid JSON.
- Missing company information.
- Empty filings arrays.
- Invalid individual records.
- Unsupported financial units.
- Very long company names.
- Large filing histories.

Show actionable error messages and recovery options.

Do not let an invalid upload destroy the previously working dashboard.

## 7. Visual design system

Use a restrained FileSure-inspired financial SaaS design.

Suggested palette:

- Primary purple: #9953AD.
- Page background: #F7F8FA.
- Surface: #FFFFFF.
- Primary text: #172033.
- Secondary text: #64748B.
- Border: #E2E8F0.
- Positive: #15803D.
- Negative: #DC2626.
- Warning: #D97706.

Adjust foreground shades where necessary to achieve accessible contrast.

Use Inter, Geist, or a suitable system font.

Use consistent spacing, typography, alignment, and subtle borders.

Prefer:

- Clear visual hierarchy.
- Compact navigation.
- Readable financial figures.
- Thoughtful whitespace.
- Simple, meaningful icons.
- Consistent chart colours.
- Restrained motion.

Avoid:

- Generic AI-generated dashboard aesthetics.
- Excessive gradients.
- Glassmorphism.
- Decorative glowing buttons.
- Excessive card nesting.
- Oversized hero sections.
- Unnecessary illustrations.
- Unverified FileSure branding assets.
- Placeholder content in the final UI.

Make the interface feel like a credible product, while identifying it as an assessment prototype rather than an official FileSure service.

## 8. Responsive and accessible behaviour

Test at approximately:

- 320px mobile.
- 375px mobile.
- 768px tablet.
- 1024px laptop.
- 1440px desktop.

Requirements:

- No page-level horizontal overflow.
- KPI cards adapt to screen width.
- Charts remain readable.
- Long names wrap correctly.
- Filing tables adapt or use contained scrolling.
- Touch targets are comfortable.
- Keyboard navigation works.
- Visible focus indicators.
- Semantic HTML and appropriate heading hierarchy.
- Meaningful accessible labels.
- Information is not conveyed through colour alone.
- Respect reduced-motion preferences.

Aim for WCAG AA contrast.

## 9. Suggested project structure

Keep the architecture simple and understandable:

- app/
  - layout.tsx
  - page.tsx
  - globals.css
- components/
  - dashboard/
  - charts/
  - timeline/
  - data-quality/
  - filings/
  - ui/
- lib/
  - data/
    - schema.ts
    - normalize.ts
    - deduplicate.ts
    - revisions.ts
    - anomalies.ts
    - financials.ts
    - pipeline.ts
  - formatters.ts
- types/
  - filings.ts
- data/
  - filings.json
- tests/
  - data-pipeline.test.ts
  - financials.test.ts
- ai-chats/
- README.md

Adapt the structure if a simpler design is more appropriate. Explain significant changes.

## 10. Testing requirements

Write automated tests for:

- Both supported date formats.
- Invalid calendar dates.
- Equivalent duplicate records.
- Conflicting duplicate IDs.
- Rupees, lakhs, and crores conversion.
- Unknown financial units.
- Explicit revised accounts.
- Missing financial years.
- Negative profits.
- Genuine zero values.
- Division-by-zero protection.
- Loan chronology warnings.
- Suspicious financial changes.
- Unsorted filings.
- Empty datasets.
- Invalid root structures.
- Partially invalid records.
- Unknown filing types.
- Large datasets.
- Exact baseline financial results.

Use synthetic fixtures for edge-case testing without modifying the original dataset.

Run the tests, linting, TypeScript checks, and production build.

Report actual execution results. Never claim that tests passed unless they were executed successfully.

Manually inspect desktop and mobile layouts where browser access is available.

If browser testing is unavailable, explicitly state that limitation and provide reproducible verification steps.

## 11. Performance requirements

Avoid repeated expensive data processing on every render.

Use appropriate maps, sets, and memoization where beneficial.

Do not render thousands of filing rows simultaneously.

Avoid unnecessary client-side JavaScript and heavy dependencies.

Use a documented, reasonable upload-size or record-count limit if required, with a clear error message.

Do not introduce complex infrastructure for a small static assessment.

## 12. Documentation and submission

Create a concise README containing:

- Project overview.
- Setup instructions.
- Technology choices.
- Data processing architecture.
- Detected data problems.
- Resolution policies.
- Known limitations.
- Testing instructions and actual results.
- Deployment instructions.
- Important design decisions and trade-offs.

Provide commands for local development and production build.

Prepare the project for a public GitHub repository and free Vercel deployment.

Create an `ai-chats` folder for my genuine exported AI conversations.

Do not fabricate AI chat transcripts, rewrite conversations, or generate a fake development history.

Do not write a video narration script. I will demonstrate and explain the actual project myself.

Do not publish or submit anything without my approval.

## 13. Collaboration workflow

Work in the following phases:

Phase 1: Inspect the dataset and present a data audit and implementation plan.

Phase 2: Scaffold the project and implement the data processing pipeline.

Phase 3: Write and execute tests before relying on the financial output.

Phase 4: Implement the responsive dashboard and filing explorer.

Phase 5: Test edge cases, accessibility, responsiveness, and production build.

Phase 6: Prepare documentation and deployment.

After each phase, explain:

- What was implemented.
- Why the approach was chosen.
- Which files changed.
- What was tested.
- Any failures or limitations.
- What I should personally verify.
- The next proposed step.

Do not conceal errors or automatically accept your first implementation.

If a test or visual check reveals a problem, show the actual problem, explain its cause, and fix it.

Ask me for approval before major architectural changes or external publishing.

Start with Phase 1 only. Inspect the actual supplied JSON and provide the audit and implementation plan before generating application code.

---

# 6\. Implementation plan - Step by step

Master prompt கொடுத்த உடனே AI முழு project-ஐயும் ஒரே நேரத்தில் generate பண்ண விடாத. Phase by phase போனால் தவறுகளை identify பண்ண முடியும்.

---

**Estimated total**

**3 hours**

இந்த timing ஒரு target estimate. Testing அல்லது deployment problems வந்தால் extra time தேவைப்படலாம்.

# 7\. Follow-up prompts for each phase

இந்த prompts முக்கியம் macha. Company உன்னுடைய AI chats-ஐ பார்க்கும்போது, நீ AI-ஐ எப்படி guide பண்ற, verify பண்ற என்பதைக் காட்டும். Actual implementation output-க்கு ஏற்ற மாதிரி prompts-ஐ பயன்படுத்தணும்.

### Prompt 2 - Data processing

**standard: **

Proceed with the approved data processing implementation.

Keep the original dataset unchanged and separate all transformation logic from the UI.

Pay particular attention to the order of date normalization, duplicate detection, and revision resolution.

Show me how the implementation prevents double-counting S1081 and correctly selects S1171 for FY 2021-22.

Explain how confirmed data issues differ from unresolved anomalies. Do not silently repair the suspicious FY 2023-24 figures or loan chronology.

Implement the pipeline and automated tests before creating dashboard components.

### Prompt 3 - Verify financial accuracy

**standard: **

Before proceeding to the UI, independently verify the financial calculations against the original JSON.

Run the automated tests and show the actual processed financial-year table.

Confirm the following:

- 19 raw filings.
- 18 unique filing IDs.
- Eight effective annual account records.
- FY 2020-21 remains missing rather than zero.
- FY 2021-22 uses the explicitly revised accounts.
- FY 2024-25 revenue is INR 112,460,000.
- FY 2024-25 profit is INR 10,230,000.

Investigate any mismatch instead of modifying the expected values to make tests pass.

Report actual test failures and explain their fixes.

### Prompt 4 - UI implementation

**standard: **

Now implement the dashboard using the verified data pipeline.

Prioritize the first-time experience of a business owner who has only 60 seconds to understand the company.

Use a restrained purple-and-white financial SaaS design inspired by FileSure's visual identity.

Place the company overview, latest financial results, and concise company story near the top.

Make unresolved anomalies visible without overwhelming the user.

Use separate revenue and profit charts, preserve missing-year gaps, and distinguish financial years from filing dates.

Avoid hardcoded financial figures and unnecessary decorative elements.

Ensure the interface is readable on both a 375px mobile screen and a 1440px desktop screen.

### Prompt 5 - Critical review

**standard: **

Review the implementation as a strict external FileSure evaluator rather than its original developer.

Look for genuine functional, financial, accessibility, and usability problems.

Specifically inspect:

- Duplicate handling.
- Revised account selection.
- Financial unit conversion.
- Missing-year chart gaps.
- Negative profit representation.
- Misleading growth calculations.
- Loan chronology warnings.
- Suspicious financial values.
- Mobile overflow.
- Empty and invalid JSON.
- Long company names and large filing histories.

For each actual issue found, provide the reproduction steps, expected behaviour, actual behaviour, root cause, and proposed fix.

Prioritize issues by impact.

Do not invent bugs or claim that checks were performed when they were not.

Fix verified issues and rerun the relevant tests.

### Prompt 6 - Final quality check

**standard: **

Perform the final pre-deployment review.

Run the available automated tests, linting, TypeScript checks, and production build.

Verify that the default dataset loads without authentication and that the interface contains no placeholder data, unsupported claims, broken controls, or unnecessary dependencies.

Review the README against the actual implementation.

Provide a concise release checklist showing what passed, what failed, and what still requires manual verification.

Prepare the project for GitHub and Vercel deployment, but do not publish or submit anything without my approval.

---

# 8\. நம்ம project மற்ற candidates-விட எப்படி stand out ஆகும்?

| Ordinary implementation | நம்ம implementation |
|--------|--------|
| Raw JSON table | Understandable company story |
| Direct chart rendering | Validated financial data |
| Missing year shown as zero | Explicit missing-data gap |
| Duplicate records counted | Semantic deduplication |
| Original and revised figures added | Revision resolution |
| Suspicious values silently corrected | Transparent anomaly warnings |
| Desktop-first design | Responsive and accessible design |
| No source traceability | Filing-level audit trail |
| AI-generated code without checks | Verified implementation and tests |

Extra features அதிகமா add பண்ணுறதை விட, இந்த core requirements-ஐ correct-ah implement பண்ணுவது முக்கியம்.

# 9\. Video preparation

Company strictly script படிக்கக்கூடாது என்று சொல்லியிருக்காங்க. அதனால் script வேண்டாம். கீழே இருக்கிற topics மட்டும் நினைவில் வச்சுக்கோ.

| Time | Demonstration topic |
|--------|--------|
| 0:00-0:40 | Company overview and project purpose |
| 0:40-1:40 | Financial charts and company story |
| 1:40-2:40 | Data anomalies and handling decisions |
| 2:40-3:40 | Actual AI mistake, detection and fix |
| 3:40-4:30 | Mobile layout and invalid input handling |
| 4:30-5:00 | Testing and technical decisions |

AI mistake ஒன்றை வேண்டுமென்றே create பண்ண வேண்டாம். Development செய்யும்போது உண்மையிலேயே வருகிற mistake-ஐ identify பண்ணி fix பண்ணினால் போதும்.

# 10\. Final submission checklist

## Project readiness

## %

of  tasks completed

---

[Open FileSure submission page](https://careers.filesure.in/project/send)

**என்னுடைய recommendation\:** Cursor அல்லது Claude Code use பண்ணி இந்த project develop பண்ணு. உனக்கு Next.js ஏற்கனவே பழக்கம் இருக்கிறதுனால, live interview-லயும் explain பண்ண easy-ah இருக்கும்.

இப்போதைக்கு actual dataset analysis, expected financial output, master prompt, design concept மற்றும் implementation plan தயார். Website code இன்னும் உருவாக்கப்படவில்லை; automated tests, browser testing, deployment எதுவும் இன்னும் செய்யப்படவில்லை.

முதலில் மேலே கொடுத்த **Master Prompt** மற்றும் `filings.json` file-ஐ coding AI-க்கு கொடு. அது கொடுக்கிற Phase 1 analysis-ஐ இங்க அனுப்பு. நம்ம verify பண்ணிட்டு அடுத்த phase போகலாம் da.

## Prompt:
26/12/2026, 20:53:24

I reproduced and fixed **five issues**. The most serious could withhold valid revised accounts from a replacement dataset. The original `filings.json` remains byte-for-byte unchanged, and all sample financial totals still match the verified baseline.

| Priority                                            | How to reproduce                                                                            | Expected behavior                                                     | Actual behavior and root cause                                                                                                   | Fix applied                                                                                                                                                                            |
| --------------------------------------------------- | ------------------------------------------------------------------------------------------- | --------------------------------------------------------------------- | -------------------------------------------------------------------------------------------------------------------------------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| **High — Valid revision withheld**                  | Import two copies of the same revised filing, with notes `Revised` and `revised`.           | Count the revision once and use it for the year.                      | The year was withheld. Duplicate detection compared the raw note, while revision selection treated both spellings as equivalent. | Both stages now use the same revision-marker rule. The original notes remain available for audit.                                                                                      |
| **Medium — False loan warning**                     | Import two loans with the same lender and amount, each registered before its own repayment. | The sequence alone should produce no warning.                         | The earliest repayment was compared with the latest registration, so two correctly ordered sequences triggered a warning.        | The check now considers registrations available by each repayment date. The sample `S1190`/\`S1102\` warning still requires verification.                                              |
| **Medium — Missing-year keyboard feedback**         | Tab into a chart and use the arrow keys to reach FY 2020–21.                                | Explain that the figures are unavailable while keeping the chart gap. | The cursor moved to the year, but the tooltip disappeared because null values were filtered out.                                 | Both charts now show “unavailable” at the gap. Verified with the keyboard in Edge.                                                                                                     |
| **Medium — Mobile upload controls clipped**         | At 320 px, upload valid JSON so **Reset sample** appears beside **Upload JSON**.            | Both controls fit within the viewport.                                | The header forced the brand and controls onto one line, clipping the right edge.                                                 | The action group wraps when space runs out. Verified at 320 px with the 20,000-row fixture.                                                                                            |
| **Low — Repeated work during large-history search** | Load 20,000 filings and type a filing ID character by character.                            | Search should reuse the prepared filing data.                         | Each keystroke reformatted dates and rebuilt search terms for every row.                                                         | Search terms are indexed once per dataset. In a Node benchmark, ten successive searches dropped from **888 ms to 38 ms** after a **119 ms** index build, with identical result counts. |

**Verification:** Two regression tests failed before the fixes. All **32 tests** passed afterward, along with linting, TypeScript checks, and the production build.

I also verified that `S1081` counts once, `S1171` supplies FY 2021–22, unit conversions match the baseline, and losses appear below zero. FY 2020–21 remains missing, growth is omitted across missing years and from a zero denominator, and the reported FY 2023–24 values remain visible with review flags. In Edge, empty and malformed files preserved the current dashboard, a valid empty dataset showed its empty state, a 254-character company name wrapped, and the 20,000-filing history paged and found its oldest record by ID.

[Open the reviewed dashboard](http://127.0.0.1:4173/#overview)

## Response:
26/12/2026, 20:53:25 · gpt-6-2

Macha, இந்த development report பார்த்தா project நல்ல stage-க்கு வந்திருக்கு. குறிப்பாக FileSure evaluate பண்ற **AI mistake identification, debugging, data accuracy, mobile responsiveness** ஆகியவற்றுக்கு useful evidence கிடைச்சிருக்கு.

ஆனால் இது coding AI கொடுத்த verification report. நான் independently source code அல்லது browser output-ஐ verify பண்ணவில்லை.

## 1\. Current project status

| Requirement | Reported status |
|--------|--------|
| Financial data processing | Passed |
| Duplicate detection | Passed |
| Revised accounts handling | Passed |
| Financial anomaly detection | Passed |
| Automated tests | 32/32 passed |
| Mobile responsiveness | Tested at 320px |
| Large dataset handling | 20,000 filings tested |
| TypeScript and linting | Passed |
| Production build | Passed |
| Visual design review | Needs personal review |
| GitHub repository | Pending confirmation |
| Public deployment | Pending |
| AI chat export | Pending |
| Video recording | Pending |

## 2\. Performance improvement

Reported benchmark · Ten successive searches across 20,000 filings

# 95.7% faster

**Before optimization**

**888 ms**

**After optimization**

**38 ms**

Approximately 23.4× faster after a one-time 119 ms index build. Based on the reported Node benchmark.

இது நல்ல technical improvement. Interview-ல் explain பண்ணுவதற்கும் useful.

## 3\. Video-க்கு எந்த AI mistake முக்கியம்?

அந்த five issues-ல் இந்த மூன்று issues-ஐ நீ நல்லா புரிஞ்சுக்கோ.

**Issue 1 - Revised accounts withheld**

`Revised` மற்றும் `revised` இரண்டும் ஒரே meaning. ஆனால் duplicate detection case-sensitive ஆக இருந்ததால் valid financial accounts reject ஆகியிருக்கு.

Fix: இரண்டு processing stages-லும் consistent revision-marker normalization பயன்படுத்தியிருக்காங்க.

**Issue 2 - False loan warning**

ஒரே bank, ஒரே amount-ல் multiple loans இருக்கும்போது, earliest repayment-ஐ latest registration உடன் compare பண்ணுவது தவறு.

Fix: ஒவ்வொரு repayment date-க்கும் முன்னாடி available registrations-ஐ consider பண்ணியிருக்காங்க. இருப்பினும் unique loan identifier இல்லாததால் exact loan matching உறுதிப்படுத்த முடியாது.

**Issue 3 - Search performance**

ஒவ்வொரு character type பண்ணும்போதும் 20,000 records-ஐ மறுபடியும் format பண்ணியிருக்கு.

Fix: Search index ஒருமுறை உருவாக்கி அதை reuse பண்ணியிருக்காங்க.

இதெல்லாம் உண்மையான development issues என்பதால், actual code மற்றும் regression tests-ஐ video-ல் demonstrate பண்ணலாம்.

## 4\. Next prompt - Final design and usability review

இப்போ coding functionality report நல்லா இருக்கு. ஆனால் FileSure **design counts as much as the code** என்று சொல்லியிருக்காங்க. அதனால் deployment முன்னாடி இந்த prompt கொடு.

**standard: **

The functional review is complete, and the reported regression tests, financial calculations, and production build are passing.

Now conduct a final product design and usability review from the perspective of a FileSure customer and hiring evaluator.

Do not unnecessarily redesign working components or introduce new features.

Focus on the following:

1. Open the actual rendered dashboard in the browser and inspect it visually at 320px, 375px, 768px, 1024px, and 1440px.
2. Capture desktop and mobile screenshots for my personal review.
3. Evaluate whether a first-time business owner can understand the company's story within 60 seconds.
4. Review typography, spacing, alignment, colour contrast, information hierarchy, chart readability, and consistency.
5. Ensure the company story reads naturally rather than like a technical data-processing report.
6. Make the distinction between resolved processing issues and unresolved financial anomalies immediately understandable.
7. Verify that the suspicious FY 2023-24 figures are visible and clearly explained without implying an unverified correction.
8. Check whether the missing financial year and revised accounts are understandable to a non-technical user.
9. Remove unnecessary visual clutter, redundant labels, placeholder content, and excessive technical terminology.
10. Verify keyboard accessibility, focus indicators, mobile touch targets, and responsive behaviour.
11. Confirm that the interface does not imply official FileSure affiliation or verified MCA records.
12. Preserve the original dataset, verified financial results, and all existing regression tests.

Before making significant design changes, explain the actual usability problem, show the evidence, and propose a focused improvement.

After applying any verified improvements, rerun the automated tests, linting, TypeScript checks, and production build.

Report actual results, remaining limitations, and screenshots.

Do not invent issues or claim visual checks that were not performed. Do not publish the project yet.

## 5\. Next prompt - Deployment preparation

Design review முடிஞ்சதும் இந்த prompt கொடு.

**standard: **

Prepare the reviewed FileSure assessment project for public GitHub and Vercel deployment.

Before publishing:

- Inspect the complete repository structure.
- Remove temporary files, debugging logs, unnecessary assets, and unused dependencies.
- Verify that no credentials, API keys, personal information, or local machine paths are committed.
- Confirm that the original filings.json remains unchanged.
- Ensure the README accurately describes the actual architecture, data handling policies, tests, performance measurements, and known limitations.
- Ensure installation and build commands work from a clean checkout.
- Verify that the ai-chats directory exists for my genuine, unedited Markdown conversation exports.
- Confirm that the production application does not depend on localhost or unavailable external services.
- Run the complete test suite and production build one final time.

Provide exact, beginner-friendly commands for creating the public GitHub repository, pushing the project, and deploying it to Vercel.

After deployment, verify that the public URL opens without authentication and that the main features work correctly.

Do not fabricate deployment URLs, AI conversations, benchmark results, or test results. Ask for my approval before publishing.

## 6\. முக்கியமான விஷயம்

நீ அனுப்பிய link\:

`http://127.0.0.1:4173/#overview`

இது **localhost link**\. உன்னுடைய laptop-ல் மட்டும்தான் open ஆகும். FileSure team இதை access பண்ண முடியாது. Vercel deployment முடிச்சு public URL submit பண்ணணும்.

**Macha, இப்போ dashboard-oda full desktop screenshot மற்றும் mobile screenshot எனக்கு அனுப்பு.** Design, layout, colours, chart presentation எல்லாத்தையும் பார்த்து, submission முன்னாடி என்ன improve பண்ணலாம்னு review பண்ணலாம்.



---
Powered by [ChatGPT Exporter](https://www.chatgptexporter.com)