# Welcome to your Lovable project

## Project info

**URL**: https://lovable.dev/projects/84322c50-98b7-4990-ba4e-2545accf5d91

## How can I edit this code?

There are several ways of editing your application.

**Use Lovable**

Simply visit the [Lovable Project](https://lovable.dev/projects/84322c50-98b7-4990-ba4e-2545accf5d91) and start prompting.

Changes made via Lovable will be committed automatically to this repo.

**Use your preferred IDE**

If you want to work locally using your own IDE, you can clone this repo and push changes. Pushed changes will also be reflected in Lovable.

The only requirement is having Node.js & npm installed - [install with nvm](https://github.com/nvm-sh/nvm#installing-and-updating)

Follow these steps:

```sh
# Step 1: Clone the repository using the project's Git URL.
git clone <YOUR_GIT_URL>

# Step 2: Navigate to the project directory.
cd <YOUR_PROJECT_NAME>

# Step 3: Install the necessary dependencies.
npm i

# Step 4: Start the development server with auto-reloading and an instant preview.
npm run dev
```

**Edit a file directly in GitHub**

- Navigate to the desired file(s).
- Click the "Edit" button (pencil icon) at the top right of the file view.
- Make your changes and commit the changes.

**Use GitHub Codespaces**

- Navigate to the main page of your repository.
- Click on the "Code" button (green button) near the top right.
- Select the "Codespaces" tab.
- Click on "New codespace" to launch a new Codespace environment.
- Edit files directly within the Codespace and commit and push your changes once you're done.

## What technologies are used for this project?

This project is built with:

- Vite
- TypeScript
- React
- shadcn-ui
- Tailwind CSS
- OpenAI API Integration

## How can I deploy this project?

Simply open [Lovable](https://lovable.dev/projects/84322c50-98b7-4990-ba4e-2545accf5d91) and click on Share -> Publish.

## I want to use a custom domain - is that possible?

We don't support custom domains (yet). If you want to deploy your project under your own domain then we recommend using Netlify. Visit our docs for more details: [Custom domains](https://docs.lovable.dev/tips-tricks/custom-domain/)

## Setting up the OpenAI API

This project includes integration with the OpenAI API for AI-powered features. To set up the API:

1. **Get an API Key**: Sign up at [OpenAI](https://platform.openai.com/) and create an API key.

2. **Configure Environment Variables**:
   - Copy the `.env.example` file to `.env.local`
   - Add your OpenAI API key to the `VITE_OPENAI_API_KEY` variable
   - Optionally customize other settings like the model or API endpoint

   ```sh
   # Copy the example environment file
   cp .env.example .env.local
   
   # Edit the file with your API key
   # VITE_OPENAI_API_KEY=your_actual_api_key_here
   ```

3. **Restart Development Server**: If your development server is running, restart it to apply the new environment variables.

4. **Using the API**: The project includes:
   - Type definitions in `src/types/openai.ts`
   - API service in `src/services/openai.ts`
   - React hook in `src/hooks/use-openai.ts`
   - Example chat interface in `src/components/ChatInterface.tsx`

The API integration is set up to work with the PC part picker functionality, allowing AI-powered recommendations based on user requirements.
