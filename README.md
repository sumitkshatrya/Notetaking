# iNotebook — Note-taking App

React and Express note-taking application with separate authentication and notes routes, MongoDB persistence, and React Context for notebook state.

## Project structure

- `backend/` — Backend API
- `public/` — Static assets
- `src/` — Application source

## Run locally

Install Node.js and npm. Use the repository's existing lockfiles and configure any required services before starting.


```bash
git clone https://github.com/sumitkshatrya/Notetaking.git
cd Notetaking
```
### backend


```bash
cd backend
npm install
npm start
```
Run this component in its own terminal from the repository root.

### Application


```bash
npm install
npm start
```
Available checks: `npm run build`, `npm run test`.

The root `npm run both` script is also available for starting both processes after installing their dependencies.

### Configuration

Before starting the application, create local environment files from the checked-in placeholder templates (run from the repository root in Git Bash):

```bash
cp backend/.env.example backend/.env
```

On Windows PowerShell, use `Copy-Item` instead of `cp`. Fill the local files with your own development configuration. Set the equivalent environment variables in the deployment provider's environment/secret settings before deploying. Do not commit `.env` files or paste real credentials into documentation.

## Technology

`react` · `react-router-dom` · `express` · `mongoose` · `jsonwebtoken` · `react-scripts`

## Verification

Register a disposable test account, log in, create a note, edit it and remove it. Confirm authorization before using real data.

The commands above are defined by the repository. Build and runtime results should be checked in the target environment before deployment.

## Maintenance

Keep changes focused, document configuration requirements, and follow the [commit and review conventions](https://github.com/sumitkshatrya/sumitkshatrya/blob/main/CONTRIBUTING.md). Report reproducible bugs through the repository's issue tracker without including credentials or personal data.
