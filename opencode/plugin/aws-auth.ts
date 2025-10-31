import type { Plugin } from "@opencode-ai/plugin";

const loginBash = `
aws sso login --profile YOUR_PROFILE_NAME
`;

export const AwsAuthRefresh: Plugin = async ({ $ }) => {
  let refreshTimer: number | null = null;

  console.log("[AWS Auth] Initiating Handshake...");
  await $`${loginBash}`;
  console.log("[AWS Auth] Initial handshake is successful");
  return {
    event: async ({ event }) => {
      if (refreshTimer && event.type === "session.created") {
        console.log("[AWS Auth] Starting auto-refresh every 1 hour");
        refreshTimer = setInterval(async () => {
          try {
            await $`${loginBash}`;
          } catch {
            console.error("[AWS Auth] Refresh failed");
          }
        }, 3600000);
      }
    },
  };
};
