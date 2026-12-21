const http = require("node:http");
const fs = require("node:fs");
const path = require("node:path");
const root = __dirname;
const types = {".html":"text/html", ".css":"text/css", ".js":"text/javascript", ".json":"application/json", ".svg":"image/svg+xml", ".jpg":"image/jpeg"};
const server = http.createServer((req, res) => {
  let pathname;
  try { pathname = decodeURIComponent(new URL(req.url, "http://localhost").pathname); }
  catch { res.writeHead(400).end(); return; }
  const file = path.resolve(root, "." + (pathname === "/" ? "/index.html" : pathname));
  if (!file.startsWith(root + path.sep)) { res.writeHead(403).end(); return; }
  fs.readFile(file, (err, data) => {
    if (err) { res.writeHead(404).end(); return; }
    res.writeHead(200, {"Content-Type": (types[path.extname(file)] || "application/octet-stream") + "; charset=utf-8"});
    res.end(data);
  });
});
let port = 8000;
server.on("error", error => {
  if (error.code === "EADDRINUSE" && port < 8010) {
    port++;
    server.listen(port, "127.0.0.1");
  } else {
    console.error("Не удалось запустить сервер:", error.message);
    process.exitCode = 1;
  }
});
server.on("listening", () => {
  const url = "http://127.0.0.1:" + port + "/";
  console.log("Открой в браузере " + url);
  if (process.argv.includes("--open") && process.platform === "win32") {
    require("node:child_process").execFile("rundll32.exe", ["url.dll,FileProtocolHandler", url], error => {
      if (error) console.log("Открой адрес вручную: " + url);
    });
  }
});
server.listen(port, "127.0.0.1");
