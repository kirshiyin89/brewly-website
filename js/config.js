/*
 * Brewly Coffee – site configuration.
 *
 * This is the only file to change when the chat backend moves (for example
 * from Railway to Cloud Run, or back to a local tunnel). Every page loads it
 * before js/chatbot.js.
 *
 * apiBase: base URL of the ai-assistant backend, without a trailing slash.
 * For local development, use "http://localhost:7860".
 */
window.BREWLY_CONFIG = {
  apiBase: "https://spring-ai-rag-demo-production.up.railway.app"
};
