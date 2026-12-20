# AgriAI Crop Assistant – Assignment 4 Upgrade

AgriAI is an agriculture-focused website continued from Assignments 1–3. The current upgrade keeps the existing crop knowledge library and shared website structure, and adds a multimodal crop assistant that accepts written symptoms and an optional crop photograph.

## Technology

- Frontend: HTML5, CSS3 and vanilla JavaScript
- Backend: Node.js Vercel Serverless Function
- AI: OpenAI Responses API with text and image input
- Database: MongoDB Atlas (optional until credentials are configured)
- Deployment: Vercel

## Run locally

1. Install Node.js 20 or later.
2. Install the Vercel CLI and dependencies: `npm install`.
3. Copy `.env.example` to `.env.local` and fill in your credentials.
4. Run `npm run dev`.
5. Open the local URL printed by Vercel.

Do not open the HTML file directly when testing the AI feature. The `/api/ai-assistant` endpoint must be served by Vercel's local development server.

## Environment variables

- `OPENAI_API_KEY`: Secret OpenAI API key. Never expose it in frontend JavaScript or commit it to GitHub.
- `OPENAI_MODEL`: Optional model name. Defaults to `gpt-4.1-mini`.
- `MONGODB_URI`: MongoDB Atlas connection string.
- `MONGODB_DB_NAME`: Database name. Defaults to `agriai`.

If MongoDB credentials are not configured, the AI endpoint can still return answers, but analysis records will not be saved. Configure MongoDB before demonstrating database integration for the assignment.

## Multimodal assistant flow

1. The farmer selects a crop and enters a question or symptom description.
2. The farmer may attach a JPG, PNG or WEBP image up to 5 MB.
3. Browser JavaScript submits the fields as `FormData` to `/api/ai-assistant`.
4. The Vercel function validates the request and sends text and image to the OpenAI Responses API.
5. The response is displayed as text in the report panel.
6. When MongoDB Atlas is configured, crop, question, location, image filename, response and timestamp are saved in `crop_analyses`.

## MongoDB collection

The endpoint creates/uses the `crop_analyses` collection with documents containing `crop`, `question`, `location`, `imageName`, `answer` and `createdAt`. Image bytes are not stored in MongoDB.

## Deployment on Vercel

1. Push the project to GitHub.
2. Import the repository in Vercel.
3. Add `OPENAI_API_KEY`, `OPENAI_MODEL`, `MONGODB_URI` and `MONGODB_DB_NAME` in Vercel Project Settings → Environment Variables.
4. Redeploy after adding or changing environment variables.
5. Test the deployed crop assistant using a real crop image and question.

## Important limitations

- The AI output is guidance, not a confirmed plant disease diagnosis.
- Credentials are not included in this repository.
- Live AI and database behavior cannot work until valid environment variables are configured.
- Authentication forms are still front-end demonstrations and require a separate secure authentication implementation before being treated as real accounts.

## AI prompts

See `PROMPTS.md`. Add every prompt used by all team members during subsequent development and debugging.
