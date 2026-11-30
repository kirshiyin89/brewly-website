/*
 * Brewly Coffee – chat widget loader.
 *
 * Every page already loads this script, so the widget appears on all pages
 * without per-page changes. The script loads the modules in js/brewly-chat/.
 *
 * The backend address comes from js/config.js (window.BREWLY_CONFIG.apiBase),
 * which every page loads before this script. To use a different backend for
 * one page only, set data-api-base on the script tag:
 *
 *   <script src="js/chatbot.js" data-api-base="http://localhost:7860"></script>
 */
(function () {
  "use strict";

  // Used only when js/config.js is missing or has no apiBase (local development).
  var LOCAL_API_BASE = "http://localhost:7860";

  // document.currentScript is only set while this script runs, so read it now.
  var script = document.currentScript;
  if (!script) {
    return;
  }

  var config = window.BREWLY_CONFIG || {};
  var apiBase = script.dataset.apiBase || config.apiBase;
  if (!apiBase) {
    console.warn("Brewly chat: no apiBase in js/config.js. Using " + LOCAL_API_BASE + ".");
    apiBase = LOCAL_API_BASE;
  }

  var widgetUrl = new URL("brewly-chat/widget.js", script.src).href;
  var cssUrl = new URL("brewly-chat/widget.css", script.src).href;

  import(widgetUrl)
    .then(function (widget) {
      widget.mountBrewlyChat({ apiBase: apiBase, cssUrl: cssUrl });
    })
    .catch(function (error) {
      console.error("Brewly chat widget could not be loaded.", error);
    });
})();
