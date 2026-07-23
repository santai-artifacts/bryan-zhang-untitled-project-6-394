import { readFileSync } from "fs";

const html = readFileSync(`${import.meta.dir}/public/index.html`, "utf-8");

export default {
  port: process.env.PORT || 3000,
  fetch(req: Request) {
    const { pathname } = new URL(req.url);

    if (pathname === "/" || pathname === "/index.html") {
      return new Response(html, {
        headers: { "Content-Type": "text/html" },
      });
    }

    return new Response("Not Found", { status: 404 });
  },
};
