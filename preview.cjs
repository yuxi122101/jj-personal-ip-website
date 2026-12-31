"use strict";

const { createServer } = require("node:http");
const { createReadStream, realpathSync, statSync } = require("node:fs");
const { join, extname } = require("node:path");
const { pipeline } = require("node:stream");

const types = {
  ".html": "text/html; charset=utf-8",
  ".js": "text/javascript; charset=utf-8",
  ".css": "text/css; charset=utf-8",
  ".svg": "image/svg+xml",
  ".webp": "image/webp",
  ".jpg": "image/jpeg",
  ".mp4": "video/mp4"
};
const allowed = [
  /^\/(index\.html|site\.js|style\.css)$/,
  /^\/(b|compare)\.(html|css|js)$/,
  /^\/assets\/[a-z]+\.(webp|svg)$/,
  /^\/assets\/photos\/[a-z]+-\d+\.webp$/,
  /^\/assets\/video\/(stage|story)\.(mp4|jpg|webp)$/
];

// Browsers seek using a single byte range, sometimes requesting the tail first.
function byteRange(header, size) {
  const match = /^bytes=(\d*)-(\d*)$/i.exec(header);
  if (!match) return null;
  const [, first, last] = match;
  const start = first ? Number(first) : Math.max(0, size - Number(last));
  const end = first && last ? Math.min(size - 1, Number(last)) : size - 1;
  return start <= end ? { start, end } : null;
}

const server = createServer((req, res) => {
  const url = req.url.split("?")[0];
  const path = url === "/" ? "/index.html" : url;
  if (!allowed.some(pattern => pattern.test(path))) return res.writeHead(404).end();
  if (req.method !== "GET" && req.method !== "HEAD") {
    return res.writeHead(405, { Allow: "GET, HEAD" }).end();
  }

  const file = join(__dirname, path);
  let size;
  try {
    const stat = statSync(file);
    if (!stat.isFile() || realpathSync(file) !== file) return res.writeHead(404).end();
    size = stat.size;
  } catch {
    return res.writeHead(404).end();
  }

  res.setHeader("Cache-Control", "no-store");
  res.setHeader("Accept-Ranges", "bytes");
  let range;
  if (req.method === "GET" && req.headers.range) {
    range = byteRange(req.headers.range, size);
    if (!range) return res.writeHead(416, { "Content-Range": `bytes */${size}` }).end();
    res.setHeader("Content-Range", `bytes ${range.start}-${range.end}/${size}`);
  }
  res.writeHead(range ? 206 : 200, {
    "Content-Type": types[extname(file)],
    "Content-Length": range ? range.end - range.start + 1 : size
  });
  if (req.method === "HEAD") return res.end();
  pipeline(createReadStream(file, range), res, error => {
    if (error && error.code !== "ERR_STREAM_PREMATURE_CLOSE") console.error(error.message);
  });
});

server.listen(Number(process.argv[2] ?? 5189), "127.0.0.1", () => {
  console.log(`JJ preview http://127.0.0.1:${server.address().port}/`);
});
