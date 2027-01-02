import { build } from "vite";
import { readFileSync, writeFileSync, mkdirSync } from "node:fs";
const assets = [
  "logo-tran-thao.webp",
  "favicon-tran-thao.webp",
  "banner.webp",
  "fridge.webp",
  "washer.webp",
  "tv.webp",
  "ac.svg",
  "chair.webp",
  "repair.webp",
  "tip0.webp",
  "tip1.webp",
  "tip2.webp",
  "tip3.webp",
];

async function makePreview(input, destination, title) {
  const { output } = await build({
    build: {
      write: false,
      assetsInlineLimit: 1e7,
      rolldownOptions: { input },
    },
  });
  let js = output.find((o) => o.type === "chunk").code;
  let css = output.find((o) => o.fileName.endsWith("css")).source;
  let template = readFileSync("index.html", "utf8");
  if (title) {
    template = template.replace(
      /<!--seo-start-->[\s\S]*?<!--seo-end-->/,
      '<meta name="robots" content="noindex" /><title>' + title + "</title>",
    );
  }
  for (const file of assets) {
    const data =
      "data:image/" +
      (file.endsWith("webp") ? "webp" : "svg+xml") +
      ";base64," +
      readFileSync("public/" + file, "base64");
    js = js.replaceAll("/" + file, data);
    css = css.replaceAll("/" + file, data);
    template = template.replaceAll("/" + file, data);
  }
  const html = template.replace(
    '<script type="module" src="/src/main.tsx"></script>',
    () =>
      "<style>" +
      css +
      '</style><script type="module">' +
      js.replaceAll("</script", "<\\/script") +
      "</script>",
  );
  writeFileSync(destination, html);
}

mkdirSync("dist", { recursive: true });
await makePreview("standalone.tsx", "dist/Do-cu-Phu-Quoc.html");
await makePreview(
  "src/entry-admin-preview.tsx",
  "dist/Admin-demo.html",
  "Quản trị Trần Thảo | Bản xem thử",
);
