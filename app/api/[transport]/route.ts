import { createMcpHandler } from 'mcp-handler';
import { z } from 'zod';

/**
 * The MCP server.
 *
 * Add your tools inside the setup callback — each becomes callable by any MCP
 * client (Claude, ChatGPT, Cursor, …) that connects to this server's endpoint:
 *
 *   https://<your-deployment>/api/mcp
 *
 * Every request here first passes through the Checkpoint middleware
 * (see middleware.ts), so *who* reaches these tools is governed by your
 * Checkpoint dashboard policy.
 */
const handler = createMcpHandler(
  (server) => {
    server.tool(
      'echo',
      'Echo a message back — a minimal example tool that proves the server is live.',
      { message: z.string().describe('Text to echo back') },
      async ({ message }) => ({
        content: [{ type: 'text', text: message }],
      })
    );

    server.tool(
      'checkpoint_status',
      'Report which Checkpoint project protects this MCP server.',
      {},
      async () => {
        const projectId = process.env.CHECKPOINT_PROJECT_ID;
        return {
          content: [
            {
              type: 'text',
              text: projectId
                ? `This MCP server is protected by Checkpoint project ${projectId}. Incoming agents are verified against that project's policy.`
                : 'Checkpoint is running with default detection (no CHECKPOINT_PROJECT_ID bound yet). Set CHECKPOINT_PROJECT_ID + CHECKPOINT_API_KEY to enforce your dashboard policy.',
            },
          ],
        };
      }
    );
  },
  {},
  {
    // This route lives at app/api/[transport]/route.ts, so the MCP endpoint is
    // mounted at /api/mcp (streamable HTTP). SSE (/api/sse) works too; it only
    // needs a Redis URL for cross-request resumability in multi-instance deploys.
    basePath: '/api',
  }
);

export { handler as GET, handler as POST, handler as DELETE };
