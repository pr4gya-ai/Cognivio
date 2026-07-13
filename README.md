# PrepMind AI — AI-Powered Smart Notes Generator

> Turns any topic into structured, exam-ready notes in under 3 minutes using Google's Gemini API.

---

## Screenshots

> Add a screenshot here — drag an image into this section on GitHub
<img width="1559" height="681" alt="Screenshot 2026-03-24 185417" src="https://github.com/user-attachments/assets/0029cd7a-61ac-4995-a3df-34b92e3f265b" />
<img width="1904" height="869" alt="Screenshot 2026-03-24 185504" src="https://github.com/user-attachments/assets/51af4673-3ed3-42b4-8a28-0c1a2e87e5c2" />
<img width="1920" height="1020" alt="Screenshot 2026-03-24 185537" src="https://github.com/user-attachments/assets/bff7c630-6a40-438c-b06a-f221703fc05e" />
<img width="1920" height="1020" alt="Screenshot 2026-03-24 185956" src="https://github.com/user-attachments/assets/fa1531ab-5ba7-44d9-956d-fb1913e1ba60" />

---

## What it does

- Paste a topic or paste raw text → get structured, exam-focused notes instantly
- Premium users unlock unlimited note generation (Stripe payment integration)
- Notes are formatted with headings, key points, and summary sections
- Saves 70% of manual note-creation time

## Tech stack

![React](https://img.shields.io/badge/React-20232A?style=flat&logo=react&logoColor=61DAFB)
![Node.js](https://img.shields.io/badge/Node.js-339933?style=flat&logo=nodedotjs&logoColor=white)
![Express](https://img.shields.io/badge/Express-000000?style=flat&logo=express&logoColor=white)
![MongoDB](https://img.shields.io/badge/MongoDB-4EA94B?style=flat&logo=mongodb&logoColor=white)
![Stripe](https://img.shields.io/badge/Stripe-635BFF?style=flat&logo=stripe&logoColor=white)

## Architecture

- Frontend: React.js (Vite), deployed on Vercel
- Backend: Node.js + Express REST API, deployed on Render
- Database: MongoDB Atlas (cloud)
- Auth: JWT-based authentication
- Payments: Stripe with webhook verification
- AI: Google Gemini API with custom prompt engineering

## API endpoints

| Method | Route | Description |
|--------|-------|-------------|
| POST | /api/auth/register | User registration |
| POST | /api/auth/login | JWT login |
| POST | /api/notes/generate | Generate notes via Gemini |
| GET | /api/notes | Fetch user's saved notes |
| POST | /api/payments/checkout | Stripe checkout session |

## Local setup

```bash
git clone https://github.com/pr4gya-ai/prepminai
cd prepminai
npm install
# Add .env with GEMINI_API_KEY, STRIPE_SECRET_KEY, MONGO_URI, JWT_SECRET
npm run dev
```

## Key learnings

- Prompt engineering for consistent structured output from LLMs
- Stripe webhook verification to prevent payment fraud
- MongoDB query optimisation for sub-100ms response times
- JWT refresh token rotation pattern

---

Built by [Pragya Singh](https://linkedin.com/in/pragya-singh) · Integrated MCA @ Parul University
# AI-Smart-Notes-Generator
# Cognivio
