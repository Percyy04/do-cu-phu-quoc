import { useCallback, useEffect, useRef, useState } from "react";
import type { Dashboard } from "../../domain/catalog.ts";
import { call } from "./client.ts";

export function useAdminDashboard(preview?: Dashboard, onReset?: () => void) {
  const [liveData, setLiveData] = useState<Dashboard>();
  const data = preview ?? liveData;
  const [checking, setChecking] = useState(!preview);
  const [signingIn, setSigningIn] = useState(false);
  const [refreshing, setRefreshing] = useState(false);
  const [updatedAt, setUpdatedAt] = useState<number>();
  const [error, setError] = useState("");
  const onResetRef = useRef(onReset);
  onResetRef.current = onReset;

  const sessionVersionRef = useRef(0);

  const reset = useCallback(() => {
    sessionVersionRef.current += 1;
    setLiveData(undefined);
    setUpdatedAt(undefined);
    setError("");
    onResetRef.current?.();
  }, []);

  const reload = useCallback(async () => {
    const version = sessionVersionRef.current;
    setError("");
    setRefreshing(true);
    try {
      const next = await call<Dashboard>();
      if (version !== sessionVersionRef.current) return;
      setLiveData(next);
      setUpdatedAt(Date.now());
    } catch (e) {
      if (version !== sessionVersionRef.current) return;
      setError((e as Error).message);
    } finally {
      if (version === sessionVersionRef.current) setRefreshing(false);
    }
  }, []);

  useEffect(() => {
    if (preview) return;
    let cancelled = false;
    const version = sessionVersionRef.current;
    window.addEventListener("expired", reset);
    call<Dashboard>()
      .then((next) => {
        if (cancelled || version !== sessionVersionRef.current) return;
        setLiveData(next);
        setUpdatedAt(Date.now());
      })
      .catch(() => {})
      .finally(() => {
        if (!cancelled) setChecking(false);
      });
    return () => {
      cancelled = true;
      window.removeEventListener("expired", reset);
    };
  }, [preview, reset]);

  const loggedIn = Boolean(data);
  useEffect(() => {
    if (preview || !loggedIn) return;
    let cancelled = false;
    const version = sessionVersionRef.current;
    const timer = window.setInterval(() => {
      if (document.visibilityState !== "visible") return;
      call<Dashboard>()
        .then((next) => {
          if (cancelled || version !== sessionVersionRef.current) return;
          setLiveData(next);
          setUpdatedAt(Date.now());
        })
        .catch(() => {});
    }, 60_000);
    return () => {
      cancelled = true;
      window.clearInterval(timer);
    };
  }, [preview, loggedIn]);

  const login = useCallback(
    async (password: string) => {
      if (signingIn || checking) return;
      setSigningIn(true);
      setError("");
      try {
        await call("/login", "POST", { password });
        await reload();
      } catch (e) {
        setError((e as Error).message);
      } finally {
        setSigningIn(false);
      }
    },
    [signingIn, checking, reload],
  );

  const logout = useCallback(async () => {
    try {
      await call("/logout", "POST");
      reset();
    } catch {
      setError("Không thể đăng xuất.");
    }
  }, [reset]);

  return {
    data,
    checking,
    signingIn,
    refreshing,
    updatedAt,
    error,
    setError,
    reload,
    login,
    logout,
  };
}
