import { defineConfig, type Plugin } from "vite";
import react from "@vitejs/plugin-react";
import type { IncomingMessage, ServerResponse } from "node:http";

const CALENDAR_PATH = "/mymellovendar";

// GitHub Pages adds the trailing slash for folders by itself. The local
// servers don't, so /mymellovendar would show the portfolio home page.
// Redirect it to /mymellovendar/ so the calendar's relative links work, and
// serve the calendar's own index.html for the folder URL.
function serveCalendarFolder(req: IncomingMessage, res: ServerResponse, next: () => void) {
  const url = req.url ?? "";
  const [path, query = ""] = url.split(/\?(.*)/s);
  const suffix = query ? "?" + query : "";

  if (path === CALENDAR_PATH) {
    res.statusCode = 301;
    res.setHeader("Location", CALENDAR_PATH + "/" + suffix);
    res.end();
    return;
  }
  if (path === CALENDAR_PATH + "/") {
    req.url = CALENDAR_PATH + "/index.html" + suffix;
  }
  next();
}

const calendarFolderRedirect: Plugin = {
  name: "calendar-folder-redirect",
  configureServer(server) {
    server.middlewares.use(serveCalendarFolder);
  },
  configurePreviewServer(server) {
    server.middlewares.use(serveCalendarFolder);
  },
};

export default defineConfig({
  base: "./",
  plugins: [react(), calendarFolderRedirect],

  server: {
    port: 3000
  },

  preview:{
    port: 4000
  }
});

