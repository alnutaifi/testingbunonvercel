const port = Number(process.env.PORT) || 3000;

const server = Bun.serve({
  port,
  fetch() {
    return new Response(`Hello World (Bun ${Bun.version})`);
  },
});

console.log(`Server running at http://localhost:${server.port}`);
