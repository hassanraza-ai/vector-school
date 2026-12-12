export const accountAuthChunkName = "account-auth-client";

/** @param {string} filename */
export function isAccountAuthAsset(filename) {
  return filename.startsWith(`${accountAuthChunkName}.`) || filename.startsWith("AccountSignIn.");
}

/** @param {string | undefined} url @param {string | undefined} publishableKey */
export function readAccountAuthConfig(url, publishableKey) {
  if (!url || !publishableKey || publishableKey !== publishableKey.trim() || !/^sb_publishable_[\w-]+$/.test(publishableKey)) return;

  try {
    const { origin, protocol } = new URL(url);
    if (protocol === "https:" && (url === origin || url === `${origin}/`)) return { origin, publishableKey };
  } catch {
    // A malformed URL leaves account sign-in disabled.
  }
}
