import type { ReactNode } from 'react';

export const metadata = {
  title: 'KYA-OS MCP Server',
  description: 'A ready-to-deploy MCP server protected by KYA-OS Checkpoint.',
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en">
      <body
        style={{
          margin: 0,
          background: '#0a0c10',
          color: '#eef1f6',
          fontFamily:
            '-apple-system, BlinkMacSystemFont, "Segoe UI", Inter, Roboto, Helvetica, Arial, sans-serif',
        }}
      >
        {children}
      </body>
    </html>
  );
}
