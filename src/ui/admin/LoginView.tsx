import { useState, type FormEvent } from "react";
import { Eye, EyeOff } from "lucide-react";
import { brandLogo } from "../brand.ts";

export function LoginView({
  brand,
  checking,
  signingIn,
  error,
  onLogin,
}: {
  brand: string;
  checking: boolean;
  signingIn: boolean;
  error: string;
  onLogin: (password: string) => Promise<void>;
}) {
  const [showPassword, setShowPassword] = useState(false);

  function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const password = String(new FormData(e.currentTarget).get("password") ?? "");
    void onLogin(password);
  }

  return (
    <div className="admin login">
      <form onSubmit={handleSubmit}>
        <img
          className="admin-logo"
          src={brandLogo}
          width={64}
          height={64}
          alt=""
        />
        <h1>Quản trị cửa hàng</h1>
        <p className="admin-login-brand">{brand}</p>
        {checking ? (
          <p role="status">Đang kiểm tra phiên đăng nhập…</p>
        ) : (
          <>
            <label htmlFor="admin-password">Mật khẩu quản trị</label>
            <div className="admin-password">
              <input
                id="admin-password"
                type={showPassword ? "text" : "password"}
                autoComplete="current-password"
                name="password"
                required
              />
              <button
                type="button"
                aria-label={showPassword ? "Ẩn mật khẩu" : "Hiện mật khẩu"}
                aria-pressed={showPassword}
                onClick={() => setShowPassword((v) => !v)}
              >
                {showPassword ? <EyeOff /> : <Eye />}
              </button>
            </div>
            {error && <p role="alert">{error}</p>}
            <button className="primary" disabled={signingIn}>
              {signingIn ? "Đang đăng nhập…" : "Đăng nhập"}
            </button>
          </>
        )}
        <a className="admin-login-back" href="/">
          Về cửa hàng
        </a>
      </form>
    </div>
  );
}
