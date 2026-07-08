const card: React.CSSProperties = {
  border: '1px solid #232b38',
  borderRadius: 14,
  padding: '18px 20px',
  background: '#12151c',
};

const mono: React.CSSProperties = {
  fontFamily: 'ui-monospace, SFMono-Regular, Menlo, monospace',
  fontSize: 13,
  color: '#7dd3fc',
};

export default function Home() {
  const projectId = process.env.CHECKPOINT_PROJECT_ID;
  const bound = Boolean(projectId);

  return (
    <main style={{ maxWidth: 720, margin: '0 auto', padding: '72px 24px 96px' }}>
      <div
        style={{
          fontSize: 12,
          letterSpacing: '0.18em',
          textTransform: 'uppercase',
          color: '#2dd4bf',
          fontWeight: 800,
        }}
      >
        KYA-OS · Checkpoint
      </div>
      <h1
        style={{ fontSize: 34, lineHeight: 1.1, letterSpacing: '-0.02em', margin: '14px 0 10px' }}
      >
        Your MCP server is live.
      </h1>
      <p style={{ color: '#9aa3b2', fontSize: 16, margin: '0 0 28px', maxWidth: '52ch' }}>
        This is a Model Context Protocol server, deployed and protected by Checkpoint. Agent traffic
        is verified in-process by the KYA-OS detection engine before it reaches your tools.
      </p>

      <div style={{ ...card, marginBottom: 14 }}>
        <div style={{ fontSize: 12, color: '#69717f', marginBottom: 6 }}>MCP endpoint</div>
        <div style={mono}>/api/mcp</div>
        <p style={{ color: '#9aa3b2', fontSize: 13.5, margin: '10px 0 0' }}>
          Point any MCP client (Claude, Cursor, ChatGPT) at{' '}
          <span style={mono}>https://&lt;this-deployment&gt;/api/mcp</span>.
        </p>
      </div>

      <div style={card}>
        <div style={{ fontSize: 12, color: '#69717f', marginBottom: 6 }}>Checkpoint</div>
        <div style={{ fontSize: 15, fontWeight: 600, color: bound ? '#34d399' : '#fbbf24' }}>
          {bound ? `Bound to project ${projectId}` : 'Default detection — no project bound yet'}
        </div>
        <p style={{ color: '#9aa3b2', fontSize: 13.5, margin: '10px 0 0' }}>
          {bound
            ? 'Incoming agents are checked against your dashboard policy.'
            : 'Set CHECKPOINT_PROJECT_ID + CHECKPOINT_API_KEY to enforce your dashboard policy.'}
        </p>
      </div>

      <p style={{ color: '#69717f', fontSize: 13, marginTop: 28 }}>
        Add your own tools in{' '}
        <span style={{ ...mono, color: '#9aa3b2' }}>app/api/[transport]/route.ts</span>. Learn more
        at{' '}
        <a href="https://kya.vouched.id" style={{ color: '#7dd3fc' }}>
          kya.vouched.id
        </a>
        .
      </p>
    </main>
  );
}
