---
name: security
description: Project-local defensive security guidance for the Vector Logistics / Вектор Логистик demo website. Use when planning or implementing forms, env variables, Telegram/email/API integrations, analytics, deployment, privacy notes, or input handling in this repository.
---

# Security Guidance

- Do not add secrets, tokens, API keys, webhook URLs, passwords, or private credentials to code.
- Do not commit `.env` files.
- Keep future Telegram, email, CRM, and API integrations server-side.
- Validate and normalize all future form input.
- Never render user input into HTML without safe handling.
- Do not log personal data from request forms.
- Do not store personal data unless there is a clear, reviewed business need.
- Include consent UI and a privacy policy link placeholder for future forms.
- Avoid unnecessary dependencies and review dependency purpose before adding one.
- Before finishing a stage, check for secrets, unsafe input handling, unapproved external assets, and scope creep.
