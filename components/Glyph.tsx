/* Small line icons used across Skills, Learning and Recognition. 24×24, stroke-based. */
const paths: Record<string, string> = {
  core: 'M8 9l-4 3 4 3M16 9l4 3-4 3M13.5 6l-3 12',
  mobile: 'M8 3h8a1.5 1.5 0 0 1 1.5 1.5v15A1.5 1.5 0 0 1 16 21H8a1.5 1.5 0 0 1-1.5-1.5v-15A1.5 1.5 0 0 1 8 3ZM11 18h2',
  state: 'M12 3 4 7.5l8 4.5 8-4.5L12 3ZM4 12l8 4.5 8-4.5M4 16.5 12 21l8-4.5',
  ui: 'M4 5h16v14H4zM4 9h16M8 13h4M8 16h8',
  test: 'M9 12l2 2 4-4M12 3l7 3v5c0 4.5-3 8.5-7 10-4-1.5-7-5.5-7-10V6l7-3Z',
  perf: 'M13 3 5 14h6l-1 7 8-11h-6l1-7Z',
  tools: 'M14.5 6.5a3.5 3.5 0 0 0 4.6 4.6L21 13l-8 8-2-2 7.9-7.9M9.5 17.5 3 11l1.5-1.5 2.5 2.5 2-2-2.5-2.5L8 6l6.5 6.5',
  server: 'M4 4h16v6H4zM4 14h16v6H4zM8 7h.01M8 17h.01',
  system: 'M4 4h6v6H4zM14 14h6v6h-6zM14 4h6v6h-6zM10 7h4M17 10v4M7 10v7h7',
  ai: 'M12 3v2M12 19v2M3 12h2M19 12h2M7 7h10v10H7zM10 10h4v4h-4zM5.6 5.6l1.4 1.4M17 17l1.4 1.4M17 7l1.4-1.4M5.6 18.4 7 17',
  prompt: 'M4 5h16v11H8l-4 4V5ZM8 9l2 2-2 2M12 13h4',
  rag: 'M5 4h9l5 5v11H5zM14 4v5h5M8 13h8M8 16h5',
  vector: 'M4 20 20 4M4 20l5-12M4 20l12-5M9 8h.01M16 15h.01M20 4h.01',
  award: 'M12 15a5 5 0 1 0 0-10 5 5 0 0 0 0 10ZM8.5 13.5 7 21l5-3 5 3-1.5-7.5',
  cert: 'M5 4h14v12H5zM9 20l3-2 3 2v-4H9v4ZM8 8h8M8 11h5',
  check: 'M5 12.5 10 17 19 7',
};

export default function Glyph({ name, size = 20 }: { name: string; size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" aria-hidden>
      <path d={paths[name] ?? paths.core} stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}
