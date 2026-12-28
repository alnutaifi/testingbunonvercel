import { createServer } from "node:http";

const port = process.env.PORT || 3000;

const server = createServer((req, res) => {
  res.writeHead(200, { "Content-Type": "text/plain; charset=utf-8" });
  res.end(`Hello World (Node.js ${process.version})\n`);
});

server.listen(port, () => {
  console.log(`Server running at http://localhost:${port}`);
});
