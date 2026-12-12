import { useEffect, useRef, useState } from "react";
import AccountSync from "./AccountSync";
import { baselineKey } from "../lib/account-sync";
import { academyUrl } from "../lib/routes";
import type { createAccountAuth } from "../lib/account-auth-client";

type AuthConfig = { origin: string; publishableKey: string };

export default function AccountSignIn() {
  const auth = useRef<ReturnType<typeof createAccountAuth>>(null);
  const [user, setUser] = useState("");
  const signedIn = Boolean(user);
  const config = import.meta.env.ACADEMY_ACCOUNT_AUTH as AuthConfig | null;
  const [ready, setReady] = useState(false);
  const [pending, setPending] = useState(false);
  const [message, setMessage] = useState("Checking account session…");

  useEffect(() => {
    let lastUser = "";
    if (!config) return;

    let mounted = true;
    let unsubscribe: (() => void) | undefined;
    const { searchParams, hash } = new URL(window.location.href);
    const fragment = new URLSearchParams(hash.slice(1));
    const code = searchParams.get("code");
    const refused = searchParams.has("error") || fragment.has("error") || fragment.has("access_token");
    if (searchParams.has("code") || refused) history.replaceState(history.state, "", academyUrl("account"));
    if (!window.isSecureContext) {
      setMessage("GitHub sign-in requires a secure connection.");
      return;
    }

    async function initialize({ origin, publishableKey }: AuthConfig) {
      const { createAccountAuth } = await import("../lib/account-auth-client");
      if (!mounted) return;
      const client = createAccountAuth(origin, publishableKey);
      auth.current = client;
      const failed = refused || Boolean(code && (await client.exchangeCodeForSession(code)).error);
      if (!mounted) return;
      const { data: { subscription } } = client.onAuthStateChange((event, session) => {
        if (!mounted) return;
        const id = session?.user.id ?? "";
        if (lastUser && lastUser !== id) {
          try { localStorage.removeItem(baselineKey(origin, lastUser)); } catch { /* storage unavailable */ }
        }
        lastUser = id;
        setUser(id);
        setReady(true);
        if (event === "INITIAL_SESSION" && failed) {
          setMessage("GitHub sign-in could not finish. Try again in this browser.");
        } else {
          setMessage(session ? "Signed in with GitHub." : "Signed out.");
        }
      });
      unsubscribe = () => subscription.unsubscribe();
    }
    initialize(config).catch(() => {
      if (mounted) setMessage("Account sign-in is unavailable. Reload the page to try again.");
    });
    return () => {
      mounted = false;
      unsubscribe?.();
    };
  }, []);

  async function changeSession() {
    if (!auth.current || pending) return;
    setPending(true);
    try {
      if (signedIn) {
        const { error } = await auth.current.signOut({ scope: "local" });
        if (error) {
          const { data: { session } } = await auth.current.getSession();
          setMessage(session ? "Could not sign out. Try again." : "Signed out of this browser. Supabase could not revoke the remote session.");
        }
      } else {
        const probe = "vector-school.academy.account-storage-check";
        try {
          localStorage.setItem(probe, "1");
          localStorage.removeItem(probe);
        } catch {
          setMessage("Allow browser storage to finish GitHub sign-in in this browser.");
          return;
        }
        const redirectTo = new URL(academyUrl("account"), window.location.origin).href;
        const { error } = await auth.current.signInWithOAuth({ provider: "github", options: { redirectTo } });
        if (error) throw error;
      }
    } catch {
      setMessage(signedIn ? "Could not sign out. Try again." : "Could not open GitHub sign-in. Try again.");
    } finally {
      setPending(false);
    }
  }

  return (
    <>
      <p role="status">{message}</p>
      <button type="button" disabled={!ready || pending} onClick={changeSession}>
        {signedIn ? "Sign out of this browser" : "Sign in with GitHub"}
      </button>
      {user && !pending && config && auth.current && import.meta.env.PUBLIC_ACADEMY_BACKUP_RETENTION?.trim() &&
        <AccountSync key={user} identity={{ ...config, user, auth: auth.current }} />}
    </>
  );
}
