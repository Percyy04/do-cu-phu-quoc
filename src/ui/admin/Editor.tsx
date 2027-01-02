import { useState, useRef, useEffect, type FormEvent } from "react";
import { X, Upload, Star, Trash2 } from "lucide-react";
import {
  productCategories,
  stock,
  workflow,
  type Product,
  type Lead,
} from "../../domain/catalog.ts";
import { formatPriceInput, parsePriceInput } from "../money.ts";
import { call } from "./client.ts";
export type Edit =
  | { kind: "product"; item?: Product }
  | { kind: "category"; name?: string }
  | { kind: "lead"; lead: Lead };

const MAX_IMAGE_PIXELS = 25_000_000;
const MAX_IMAGE_DIMENSION = 1500;
const MAX_RAW_IMAGE_BYTES = 25 * 1024 * 1024;
const MAX_IMAGE_BYTES = 5 * 1024 * 1024;

async function compressImage(file: File): Promise<File> {
  if (!["image/jpeg", "image/png", "image/webp"].includes(file.type)) {
    throw Error("Chỉ hỗ trợ ảnh JPG, PNG hoặc WebP.");
  }
  let bitmap: ImageBitmap;
  try {
    bitmap = await createImageBitmap(file, { imageOrientation: "from-image" });
  } catch {
    throw Error("Không đọc được file ảnh.");
  }
  try {
    if (bitmap.width * bitmap.height > MAX_IMAGE_PIXELS) {
      throw Error("Ảnh vượt quá 25 megapixel.");
    }
    const scale = Math.min(
      1,
      MAX_IMAGE_DIMENSION / Math.max(bitmap.width, bitmap.height),
    );
    const width = Math.max(1, Math.round(bitmap.width * scale));
    const height = Math.max(1, Math.round(bitmap.height * scale));
    const canvas = document.createElement("canvas");
    canvas.width = width;
    canvas.height = height;
    const ctx = canvas.getContext("2d");
    if (!ctx) throw Error("Trình duyệt không hỗ trợ nén ảnh.");
    ctx.drawImage(bitmap, 0, 0, width, height);

    const toBlob = (type: string, quality: number) =>
      new Promise<Blob | null>((resolve) =>
        canvas.toBlob(resolve, type, quality),
      );

    let blob = await toBlob("image/webp", 0.82);
    if (!blob || blob.type !== "image/webp") {
      blob = await toBlob("image/jpeg", 0.85);
    }
    if (!blob) throw Error("Không nén được ảnh.");
    if (blob.size > MAX_IMAGE_BYTES) throw Error("Ảnh sau khi nén vẫn vượt 5 MB.");
    const ext = blob.type === "image/webp" ? "webp" : "jpg";
    return new File([blob], `photo.${ext}`, { type: blob.type });
  } finally {
    bitmap.close();
  }
}

export function Editor({
  edit,
  categories,
  close,
  saved,
}: {
  edit: Edit;
  categories: string[];
  close: () => void;
  saved: () => void;
}) {
  const ref = useRef<HTMLDialogElement>(null);
  const item = edit.kind === "product" ? edit.item : undefined;
  const lead = edit.kind === "lead" ? edit.lead : undefined;
  const [images, setImages] = useState(item?.images ?? []);
  const [selectedCategories, setSelectedCategories] = useState<string[]>(() =>
    item ? productCategories(item) : categories.length ? [categories[0]] : [],
  );
  const [priceText, setPriceText] = useState(() =>
    formatPriceInput(item?.price),
  );
  const [error, setError] = useState("");
  const [busy, setBusy] = useState(false);
  useEffect(() => {
    ref.current?.showModal();
  }, []);
  async function upload(files: File[]) {
    setBusy(true);
    setError("");
    try {
      if (images.length + files.length > 6) throw Error("Tối đa 6 ảnh.");
      for (const file of files) {
        if (file.size > MAX_RAW_IMAGE_BYTES) throw Error("Mỗi ảnh gốc tối đa 25 MB.");
        const compressed = await compressImage(file);
        const { url } = await call<{ url: string }>("/images", "POST", compressed);
        setImages((old) => [...old, url]);
      }
    } catch (e) {
      setError((e as Error).message);
    } finally {
      setBusy(false);
    }
  }
  async function save(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (busy) return;
    setError("");
    const data = Object.fromEntries(new FormData(event.currentTarget));
    setBusy(true);
    try {
      if (edit.kind === "category")
        await call("/categories", "POST", {
          previous: edit.name ?? "",
          next: data.name,
        });
      else if (lead) await call("/requests/" + lead.id, "PUT", data);
      else {
        if (!images.length) throw Error("Cần ít nhất một ảnh.");
        if (!selectedCategories.length)
          throw Error("Chọn ít nhất một danh mục.");
        const numericPrice = parsePriceInput(priceText);
        if (
          !Number.isFinite(numericPrice) ||
          numericPrice < 0 ||
          numericPrice > 1e12
        ) {
          throw Error("Giá bán không hợp lệ.");
        }
        await call(
          item ? "/products/" + item.id : "/products",
          item ? "PUT" : "POST",
          {
            ...data,
            category: selectedCategories[0],
            categories: selectedCategories,
            images,
            price: numericPrice,
            condition: data.condition + "%",
          },
        );
      }
      saved();
    } catch (e) {
      setError((e as Error).message);
      setBusy(false);
    }
  }
  return (
    <dialog
      className="editor"
      aria-labelledby="editor-title"
      ref={ref}
      onClose={close}
      onCancel={(event) => {
        if (busy) event.preventDefault();
      }}
    >
      <button
        className="close"
        aria-label="Đóng"
        disabled={busy}
        onClick={() => ref.current?.close()}
      >
        <X />
      </button>
      <form onSubmit={save}>
        {edit.kind === "category" ? (
          <>
            <h2 id="editor-title">{edit.name ? "Đổi tên" : "Thêm"} danh mục</h2>
            <label>
              Tên danh mục
              <input
                name="name"
                required
                maxLength={70}
                defaultValue={edit.name}
              />
            </label>
          </>
        ) : lead ? (
          <>
            <h2 id="editor-title">Yêu cầu #{lead.id}</h2>
            <p>{lead.title || lead.product || "Thu mua tận nơi"}</p>
            <p>{lead.details}</p>
            <a href={"tel:" + lead.phone}>{lead.phone}</a>
            <label>
              Tiến độ
              <select name="status" defaultValue={lead.status}>
                {workflow.map((s) => (
                  <option key={s}>{s}</option>
                ))}
              </select>
            </label>
            <label>
              Ghi chú nội bộ
              <textarea
                name="note"
                maxLength={1500}
                rows={5}
                defaultValue={lead.note}
              />
            </label>
          </>
        ) : (
          <>
            <h2 id="editor-title">{item ? "Sửa" : "Thêm"} sản phẩm</h2>
            <label>
              Tên sản phẩm
              <input
                name="name"
                required
                maxLength={70}
                defaultValue={item?.name}
              />
            </label>
            <fieldset className="cat-picker">
              <legend>Danh mục (có thể chọn nhiều)</legend>
              <div className="cat-picker-list">
                {categories.map((c) => {
                  const checked = selectedCategories.includes(c);
                  return (
                    <label key={c} data-checked={checked}>
                      <input
                        type="checkbox"
                        checked={checked}
                        onChange={() =>
                          setSelectedCategories((current) =>
                            current.includes(c)
                              ? current.filter((x) => x !== c)
                              : [...current, c],
                          )
                        }
                      />
                      <span>{c}</span>
                    </label>
                  );
                })}
              </div>
            </fieldset>
            <div className="pair">
              <label>
                Trạng thái
                <select name="status" defaultValue={item?.status}>
                  {stock.map((s) => (
                    <option key={s}>{s}</option>
                  ))}
                </select>
              </label>
              <label>
                Giá bán (₫)
                <input
                  name="price"
                  type="text"
                  inputMode="numeric"
                  autoComplete="off"
                  required
                  placeholder="Ví dụ: 2.350.000"
                  value={priceText}
                  onChange={(e) => {
                    const input = e.currentTarget;
                    const raw = input.value;
                    const caret = input.selectionStart ?? raw.length;
                    const digitsBeforeCaret = raw
                      .slice(0, caret)
                      .replace(/\D/g, "").length;
                    const formatted = formatPriceInput(raw);
                    setPriceText(formatted);
                    requestAnimationFrame(() => {
                      let count = 0;
                      let pos = formatted.length;
                      for (let i = 0; i < formatted.length; i++) {
                        if (count === digitsBeforeCaret) {
                          pos = i;
                          break;
                        }
                        if (/\d/.test(formatted[i])) count++;
                      }
                      input.setSelectionRange(pos, pos);
                    });
                  }}
                />
              </label>
              <label>
                Độ mới (%)
                <input
                  name="condition"
                  type="number"
                  required
                  min={0}
                  max={100}
                  defaultValue={item?.condition.slice(0, -1) ?? 90}
                />
              </label>
            </div>
            <label>
              Khu vực
              <input
                name="location"
                required
                maxLength={70}
                defaultValue={item?.location ?? "Phú Quốc"}
              />
            </label>
            <label>
              Mô tả
              <textarea
                name="description"
                maxLength={2000}
                defaultValue={item?.description}
              />
            </label>
            <b>Hình ảnh ({images.length}/6)</b>
            <small>
              Ảnh đầu là ảnh bìa. JPG, PNG hoặc WebP, tối đa 5 MB mỗi ảnh.
            </small>
            <div className="photos">
              {images.map((url, i) => (
                <div key={url}>
                  <img src={url} alt={"Ảnh " + (i + 1)} />
                  <div>
                    <button
                      type="button"
                      title="Đặt làm ảnh bìa"
                      aria-pressed={i === 0}
                      aria-label={"Đặt ảnh " + (i + 1) + " làm ảnh bìa"}
                      onClick={() =>
                        setImages([url, ...images.filter((x) => x !== url)])
                      }
                    >
                      <Star fill={i ? "none" : "orange"} />
                    </button>
                    <button
                      type="button"
                      title="Gỡ ảnh"
                      aria-label={"Gỡ ảnh " + (i + 1)}
                      onClick={() => setImages(images.filter((x) => x !== url))}
                    >
                      <Trash2 />
                    </button>
                  </div>
                </div>
              ))}
            </div>
            <label className="upload">
              <Upload /> Thêm ảnh
              <input
                type="file"
                multiple
                disabled={busy}
                accept="image/jpeg,image/png,image/webp"
                onChange={(e) => {
                  upload(Array.from(e.target.files ?? []));
                  e.target.value = "";
                }}
              />
            </label>
          </>
        )}
        {error && <p role="alert">{error}</p>}
        <button disabled={busy} className="primary">
          {busy ? "Đang xử lý…" : "Lưu thay đổi"}
        </button>
      </form>
    </dialog>
  );
}
