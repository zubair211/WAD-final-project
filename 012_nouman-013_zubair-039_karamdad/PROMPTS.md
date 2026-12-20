# AgriAI – AI Prompt Record

This file records the prompts used while developing the Assignment 4 upgrade. Add every additional AI prompt used by the team during later development.

## 1. Project planning prompt

"Review our existing AgriAI Crop Assistant website and plan an Assignment 4 upgrade that preserves the existing HTML, CSS and JavaScript work while adding a multimodal AI assistant, MongoDB Atlas and Vercel deployment."

## 2. Crop assistant interface prompt

"Improve the existing crop assistance page without removing the project's identity. Build a responsive form that accepts crop type, symptoms, an optional crop image and optional location. Include image preview, remove-image control, loading and error states, and an accessible AI response area."

## 3. Multimodal AI prompt

"Act as AgriAI, a careful agricultural information assistant. Analyze crop photographs and written descriptions together. Explain visible observations, possible causes, recommended next steps and prevention. Never claim an image-based diagnosis is confirmed, and advise local expert verification where needed."

## 4. Backend integration prompt

"Create a secure Node.js Vercel serverless endpoint that accepts multipart form data containing crop type, farmer question, optional location and optional image. Validate image MIME type and size, send text and image together to the OpenAI Responses API, keep the API key on the server, and return a safe JSON response."

## 5. MongoDB prompt

"Add MongoDB Atlas connectivity using the official MongoDB Node.js driver. Save crop analysis metadata and the AI response in a crop_analyses collection. Do not store raw image bytes in the database. Reuse a database connection between serverless invocations where possible."

## Important

The prompts above document the initial development prompts. Team members must add any further prompts they use, including debugging, changes, documentation and deployment prompts, so the submission contains the complete prompt history.
