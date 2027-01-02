# Claude SEO trong dự án

Phiên bản 3.0.1 tại commit `16d479239eaa83f1e2da6a2c8ad088f673c7a280`. [Nguồn](https://github.com/AgriciDaniel/claude-seo/tree/16d479239eaa83f1e2da6a2c8ad088f673c7a280) · [Giấy phép MIT](CLAUDE-SEO-LICENSE)

Codex tìm skill trong `.agents/skills/`. Dùng `$seo` để chọn quy trình hoặc gọi trực tiếp `$seo-local`, `$seo-technical`, `$seo-schema` hay `$seo-content`.

Đường dẫn `CLAUDE_PLUGIN_ROOT` trong hướng dẫn trỏ về `.agents` của repo này. Nếu một tác vụ cần công cụ Python, chạy ở thư mục gốc dự án.

```bash
export CLAUDE_PLUGIN_ROOT="$PWD/.agents"
"$CLAUDE_PLUGIN_ROOT/scripts/claude-seo" setup
"$CLAUDE_PLUGIN_ROOT/scripts/claude-seo" doctor --json
```

Thiết lập Python và Chromium thực hiện riêng khi cần công cụ. Bản dự án dùng các skill dưới dạng tệp, nên hook và sub-agent của Claude Code không được nạp. Các dịch vụ SEO tùy chọn cần cấu hình riêng.
