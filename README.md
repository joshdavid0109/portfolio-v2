# Joshua David's Portfolio

React site built with Create React App, hosted on Vercel.

- **Text** (experience, projects, skills, contact): `src/data/profile.json`
- **Project images**: `src/data/portfolio.ts`, matched to a project by its `id`

## Chatbot

The chatbot calls `api/chat.js`, a Vercel function that asks an open-source model through
[Ollama](https://ollama.com). The key stays on the server. Set these in Vercel under
Settings → Environment Variables, then redeploy:

| Variable          | Needed | What it is                                                                       |
| ----------------- | ------ | -------------------------------------------------------------------------------- |
| `OLLAMA_API_KEY`  | Yes    | A key from https://ollama.com/settings/keys                                      |
| `OLLAMA_MODEL`    | No     | Model name, default `gpt-oss:20b`                                                |
| `OLLAMA_BASE_URL` | No     | Your own Ollama server instead of `https://ollama.com` (it must be on the internet) |

Without a key the chatbot gives short built-in answers. `npm start` doesn't run the function, so
it does the same there; use `npx vercel dev` to try the real one locally.

---

# Getting Started with Create React App

This project was bootstrapped with [Create React App](https://github.com/facebook/create-react-app).

## Available Scripts

In the project directory, you can run:

### `npm start`

Runs the app in the development mode.\
Open [http://localhost:3000](http://localhost:3000) to view it in the browser.

The page will reload if you make edits.\
You will also see any lint errors in the console.

### `npm test`

Launches the test runner in the interactive watch mode.\
See the section about [running tests](https://facebook.github.io/create-react-app/docs/running-tests) for more information.

### `npm run build`

Builds the app for production to the `build` folder.\
It correctly bundles React in production mode and optimizes the build for the best performance.

The build is minified and the filenames include the hashes.\
Your app is ready to be deployed!

See the section about [deployment](https://facebook.github.io/create-react-app/docs/deployment) for more information.

### `npm run eject`

**Note: this is a one-way operation. Once you `eject`, you can’t go back!**

If you aren’t satisfied with the build tool and configuration choices, you can `eject` at any time. This command will remove the single build dependency from your project.

Instead, it will copy all the configuration files and the transitive dependencies (webpack, Babel, ESLint, etc) right into your project so you have full control over them. All of the commands except `eject` will still work, but they will point to the copied scripts so you can tweak them. At this point you’re on your own.

You don’t have to ever use `eject`. The curated feature set is suitable for small and middle deployments, and you shouldn’t feel obligated to use this feature. However we understand that this tool wouldn’t be useful if you couldn’t customize it when you are ready for it.

## Learn More

You can learn more in the [Create React App documentation](https://facebook.github.io/create-react-app/docs/getting-started).

To learn React, check out the [React documentation](https://reactjs.org/).
