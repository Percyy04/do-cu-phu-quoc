import express from "express";
import { rateLimit } from "express-rate-limit";
import sharp from "sharp";
import { ZodError } from "zod";
import { submit } from "../application/request.ts";
import { manage, Invalid } from "../application/manage.ts";
import { connect } from "./sqlite.ts";
import { protectedRouter } from "./auth.ts";

export function createApi(
  path = process.env.DB_PATH || "requests.db",
  password?: string,
) {
  const db = connect(path);
  const service = manage(db.repo);
  const api = express();
  api.get("/api/products", async (_, res) =>
    res.json((await db.repo.list()).filter((p) => p.status !== "Ẩn")),
  );
  api.get("/api/images/:id", (req, res) => {
    const body = db.image(req.path);
    if (!body) return res.sendStatus(404);
    res.type("webp").send(Buffer.from(body));
  });
  api.post(
    "/api/requests",
    rateLimit({ windowMs: 60000, limit: 10 }),
    express.json({ limit: "8kb" }),
    async (req, res) => {
      const ok = await submit(
        req.body,
        (await db.repo.list()).filter((p) => p.status === "Còn hàng"),
        db.inbox,
      );
      res.sendStatus(ok ? 201 : 400);
    },
  );
  const admin = protectedRouter(password);
  admin.use(express.json({ limit: "32kb" }));
  admin.get("/", async (_, res) => res.json(await service.dashboard()));
  admin.post(
    "/images",
    express.raw({
      type: ["image/png", "image/jpeg", "image/webp"],
      limit: "5mb",
    }),
    async (req, res) => {
      if (!Buffer.isBuffer(req.body)) return res.sendStatus(415);
      let body;
      try {
        const image = sharp(req.body, { limitInputPixels: 25000000 });
        if (!["jpeg", "png", "webp"].includes((await image.metadata()).format))
          throw Error();
        body = await image
          .rotate()
          .resize(1500, 1500, { fit: "inside", withoutEnlargement: true })
          .webp()
          .toBuffer();
      } catch {
        throw new Invalid("Ảnh không đọc được hoặc vượt 25 megapixel.");
      }
      res.json({ url: db.upload(body) });
    },
  );
  admin.post("/products", async (req, res) => {
    await service.save(req.body);
    res.sendStatus(201);
  });
  admin.put("/products/:id", async (req, res) => {
    await service.save(req.body, req.params.id);
    res.sendStatus(204);
  });
  admin.delete("/products/:id", async (req, res) => {
    await service.remove(req.params.id);
    res.sendStatus(204);
  });
  admin.post("/categories", async (req, res) => {
    await service.category(req.body);
    res.sendStatus(204);
  });
  admin.put("/requests/:id", async (req, res) => {
    await service.follow(Number(req.params.id), req.body);
    res.sendStatus(204);
  });
  api.use("/api/admin", admin);
  const handler: express.ErrorRequestHandler = (err, _req, res, _next) => {
    if (err instanceof Invalid)
      return res.status(400).json({ error: err.message });
    if (err instanceof ZodError)
      return res.status(400).json({ error: "Kiểm tra lại dữ liệu nhập." });
    res.sendStatus(err.status === 413 ? 413 : err.status === 400 ? 400 : 500);
  };
  api.use(handler);
  return api;
}
