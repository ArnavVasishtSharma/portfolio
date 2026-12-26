export default function StatusBadge({ status }) {
  const isShipped = status === 'shipped'

  return (
    <span
      className="font-mono text-[10.5px] uppercase tracking-[0.04em] px-2 py-[3px] rounded-full border inline-flex items-center gap-[5px] whitespace-nowrap"
      style={{
        color: isShipped ? 'var(--cyan)' : 'var(--amber)',
        borderColor: isShipped ? 'rgba(94,234,212,0.35)' : 'rgba(242,169,59,0.35)',
        background: isShipped ? 'rgba(94,234,212,0.08)' : 'rgba(242,169,59,0.08)',
      }}
    >
      <span
        className="w-[6px] h-[6px] rounded-full"
        style={{ background: isShipped ? 'var(--cyan)' : 'var(--amber)' }}
      />
      {isShipped ? 'shipped' : 'research'}
    </span>
  )
}
