// GitHub Pages only serves files that exist, so give every route in src/App.js its own page.
const fs = require("fs");

for (const route of ["about", "projects", "project", "resume", "experience"]) {
  fs.mkdirSync(`build/${route}`);
  fs.copyFileSync("build/index.html", `build/${route}/index.html`);
}

// Any other address, such as /UGC, loads the app and lets the router handle it.
fs.copyFileSync("build/index.html", "build/404.html");
