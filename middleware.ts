import { withCheckpoint } from '@kya-os/checkpoint-nextjs';

/**
 * Checkpoint protection.
 *
 * The KYA-OS Rust detection engine runs in-process (WASM), so every request to
 * this MCP server is verified locally — no per-request gateway round-trip.
 * Enforcement (block / challenge-for-delegation / observe) is governed by your
 * project's policy in the Checkpoint dashboard.
 *
 * Bind to your project by setting CHECKPOINT_PROJECT_ID + CHECKPOINT_API_KEY
 * (see .env.example). Without them the engine still runs with default detection.
 */
export default withCheckpoint({
  // The public host this server runs on. On Vercel this is provided
  // automatically; set CHECKPOINT_TENANT_HOST if you serve from a custom domain.
  tenantHost:
    process.env.CHECKPOINT_TENANT_HOST ??
    process.env.VERCEL_PROJECT_PRODUCTION_URL ??
    'localhost:3000',
  projectId: process.env.CHECKPOINT_PROJECT_ID,
  apiKey: process.env.CHECKPOINT_API_KEY,
  debug: process.env.NODE_ENV === 'development',
});

export const config = {
  // Run in the Node.js runtime so the in-process WASM detection engine isn't
  // subject to the Edge middleware bundle-size limit. (Vercel deploys Node
  // middleware as a function.)
  runtime: 'nodejs',
  // Protect everything except Next internals + static assets. The MCP endpoint
  // (/api/mcp) is intentionally included so agent traffic is policy-checked.
  matcher: ['/((?!_next/static|_next/image|favicon.ico).*)'],
};
