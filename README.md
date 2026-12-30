# Joshua David's Portfolio

React site built with Create React App, hosted on Vercel.

- **Facts** (experience, projects, skills, contact): `src/data/profile.json`
- **Plain-language project text and images**: `src/data/portfolio.ts`
- **The website preview** (business types, features, colours): `src/data/builder.ts`
- **Look**: `src/styles.css`, one file with no framework

The page has two versions, switched in the header. To send someone straight to the one for
employers, add `?for=employers` to the address.

## Chatbot

**Off for now.** The function below still works, but this design has no chat window yet. The old
one is in git history: `git show 585a2de:src/components/UI/Chatbot.tsx`.

The chatbot calls `api/chat.js`, a Vercel function that asks an open-source model hosted by
[Groq](https://groq.com). The key stays on the server. Set it in Vercel under
Settings → Environment Variables, then redeploy:

| Variable       | Needed | What it is                                 |
| -------------- | ------ | ------------------------------------------ |
| `GROQ_API_KEY` | Yes    | A key from https://console.groq.com/keys   |
| `GROQ_MODEL`   | No     | Model name, default `openai/gpt-oss-20b`   |

Without a key, or once Groq's free limit is used up, the chatbot gives short built-in answers.
`npm start` doesn't run the function, so it does the same there; use `npx vercel dev` to try the
real one locally.

## Commands

- `npm start` runs the site at http://localhost:3000
- `npm run build` makes the version that goes live, in `build/`
