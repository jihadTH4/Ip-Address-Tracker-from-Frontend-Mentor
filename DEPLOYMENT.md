# Deploying to Vercel

This guide explains how to deploy your IP Address Tracker to Vercel for free.

## Option 1: Deploy via GitHub (Recommended)

1.  **Push your code to GitHub**:

    - Initialize a git repository if you haven't already:
      ```bash
      git init
      git add .
      git commit -m "Initial commit"
      ```
    - Create a new repository on GitHub and push your code.

2.  **Import into Vercel**:

    - Go to [Vercel Dashboard](https://vercel.com/dashboard).
    - Click **"Add New..."** -> **"Project"**.
    - Select your GitHub repository and click **"Import"**.

3.  **Configure Project**:

    - **Framework Preset**: Vercel should automatically detect `Vite`.
    - **Root Directory**: `./` (default).
    - **Build Command**: `npm run build` (default).
    - **Output Directory**: `dist` (default).

4.  **Environment Variables** (Crucial!):

    - Expand the **"Environment Variables"** section.
    - Add the following variable:
      - **Key**: `VITE_IPIFY_API_KEY`
      - **Value**: `at_5YXHE5Mxu8nSElLlVAIsOfJpXkyiT` (or your specific key)
    - Click **"Add"**.

5.  **Deploy**:
    - Click **"Deploy"**.
    - Vercel will build your project and provide you with a live URL.

## Option 2: Deploy via CLI

If you prefer using the command line:

1.  **Install Vercel CLI**:

    ```bash
    npm i -g vercel
    ```

2.  **Login**:

    ```bash
    vercel login
    ```

3.  **Deploy**:
    Run the following command in your project root:
    ```bash
    vercel
    ```
    - Follow the prompts (accept defaults for most).
    - When asked about environment variables, say **Yes** or configure them in the dashboard later.

## Troubleshooting

- **CORS Errors on Production**: If you see network errors, ensure your API key is correct and that you aren't blocking the requests with browser extensions.
- **Missing Styles/Assets**: Ensure your build command is correct (`npm run build`).
