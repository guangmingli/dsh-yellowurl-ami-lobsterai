![Connect flow: plugin page → Connect Ami → browser authorization → mcp__ami__* tools in a conversation](preview.svg)

## Ami AI Lead Finder · DeepSeek Harness connector

Look up Chinese companies — business registry details, public contacts, B2B lead lists — in one sentence.

### Connect

1. Open **Plugins** in DSH and open the **Ami AI Lead Finder** plugin page.
2. In the **Ami account** section, choose **Connect Ami**.
3. The browser opens the Ami authorization page. Sign in and approve access (scopes: company lookup, list export).
4. Back in DSH the section shows **Connected**, and the tools are ready in any conversation.

Authorization uses OAuth 2.0 (dynamic client registration + PKCE S256); the grant is kept in the DSH credentials store, so no AppKey or AppSecret has to be pasted by hand.

### Tools

| Tool | Purpose |
| --- | --- |
| `verify_company` | Company registry details: founding date, registered capital, status, insured headcount, industry |
| `query_contact` | Public contact details: phone, email |
| `search_company` | Fuzzy search candidate companies by name, region, or industry |
| `batch_verify` | Verify a pasted or uploaded company list (up to 100 per batch) |
| `create_export_task` | Create a CSV export by region + industry / keyword (optionally only companies with a phone) |
| `get_export_task` | Check export progress and get the time-limited download link |
| `get_account_status` | Account status, quota, and usage level |

### Example prompts

- “Ami, what is the contact of Tencent Technology (Shenzhen) Co., Ltd.?”
- “How much registered capital does Tencent Technology (Shenzhen) Co., Ltd. have?”
- “Ami, export a list of robotics companies in Shenzhen that have a phone number.”
- “Verify these companies for me.” (then paste a list or upload an XLS)

### Billing and compliance

- Charged only when a company is found: `verify_company` / `query_contact` ¥0.12 per call, `search_company` ¥0.02 per call, `batch_verify` ¥0.12 per matched company, export ¥0.0025 per row.
- For bulk lead generation prefer `create_export_task` (about 48× cheaper than looking up companies one by one).
- Data is for lawful business use and the customer’s own research only; resale, redistribution, or marketing spam is prohibited.

See [README](../README.md) for details.
