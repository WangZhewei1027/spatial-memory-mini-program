// Build a single offline page from the same tree generator used by both AR cameras.
const fs = require("node:fs");
const path = require("node:path");
const { build } = require("esbuild");
const root = path.resolve(__dirname, "../..");
const out = path.resolve(process.argv[2] || path.resolve(root, "../outputs/linlu/forest-growth/index.html"));
const read = file => fs.readFileSync(path.resolve(__dirname, file), "utf8");

async function main() {
  const result = await build({
    absWorkingDir: __dirname, entryPoints: ["app.js"], bundle: true, write: false,
    minify: true, platform: "browser", format: "iife", target: "es2020", charset: "utf8",
    plugins: [{
      name: "browser-tree",
      setup(api) {
        // Use one browser instance of Three, including the shared text and resource modules.
        api.onResolve({ filter: /\/runtime$/ }, ({ importer, path: request }) =>
          (request.endsWith("three-runtime/runtime") || path.basename(path.dirname(importer)) === "three-runtime")
            ? { path: "runtime", namespace: "browser-tree" } : undefined);
        api.onLoad({ filter: /.*/, namespace: "browser-tree" }, () => ({
          resolveDir: __dirname, contents: 'export * as THREE from "three"',
        }));
      },
    }],
  });
  const html = read("page.html")
    .replace("<!-- logo -->", () => read("../../miniprogram/assets/forest.svg"))
    .replace("<!-- bundle -->", () => "<script>/*\n" + read("../../node_modules/three/LICENSE") + "\n*/\n" +
      result.outputFiles[0].text.replace(/<\/script/gi, "<\\/script") + "</script>");
  fs.mkdirSync(path.dirname(out), { recursive: true });
  fs.writeFileSync(out, html);
  console.log("林路", out, Math.round(Buffer.byteLength(html) / 1024), "KiB");
}
main().catch(error => { console.error(error); process.exitCode = 1; });
