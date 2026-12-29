export async function call<T = void>(
  path = "",
  method = "GET",
  data?: unknown,
): Promise<T> {
  const upload = data instanceof File;
  const res = await fetch("/api/admin" + path, {
    method,
    headers: {
      "X-Admin": "1",
      "Content-Type": upload ? data.type : "application/json",
    },
    body: upload ? data : JSON.stringify(data),
  });
  if (!res.ok) {
    if (res.status === 401 && path !== "/login")
      window.dispatchEvent(new Event("expired"));
    const body = await res.json().catch(() => null);
    throw Error(
      body?.error ??
        (res.status === 429
          ? "Thử lại sau ít phút."
          : "Không thực hiện được yêu cầu."),
    );
  }
  return res.headers.get("content-type")?.includes("json")
    ? res.json()
    : (undefined as T);
}
