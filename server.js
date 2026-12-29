import { readFile } from "node:fs/promises";
import { createServer } from "node:http";
import { env } from "node:process";
import { URL } from "node:url";

const files = new Map([
  ["/", ["index.html", "text/html"]],
  ["/styles.css", ["styles.css", "text/css"]],
  ["/app.js", ["app.js", "text/javascript"]],
  ["/game.js", ["game.js", "text/javascript"]],
]);

const assets = new Map(
  await Promise.all(
    Array.from(files, async ([path, [name, type]]) => [
      path,
      {
        body: await readFile(new URL(`./public/${name}`, import.meta.url)),
        type,
      },
    ]),
  ),
);

const port = Number(env.PORT ?? 3000);

createServer((request, response) => {
  if (request.method !== "GET" && request.method !== "HEAD") {
    response.writeHead(405, { Allow: "GET, HEAD" }).end();
    return;
  }

  const path = request.url.split("?", 1)[0];
  if (path === "/health") {
    response
      .writeHead(200, { "Content-Type": "application/json; charset=utf-8" })
      .end(request.method === "HEAD" ? undefined : '{"status":"ok"}');
    return;
  }

  const asset = assets.get(path);

  if (!asset) {
    response.writeHead(404).end();
    return;
  }

  response
    .writeHead(200, {
      "Content-Type": `${asset.type}; charset=utf-8`,
      "Content-Length": asset.body.length,
    })
    .end(request.method === "HEAD" ? undefined : asset.body);
}).listen(port, "0.0.0.0", () =>
  console.log(`Sum Club is listening on port ${port}`),
);
