import { Activity } from 'lucide-react'
import { useUptime } from '../hooks/useUptime'

export default function Footer() {
  const uptime = useUptime()

  return (
    <footer className="relative z-10 border-t border-panel-border px-7 py-5 flex items-center justify-between flex-wrap gap-[10px] font-mono text-xs text-muted">
      <div className="flex items-center gap-2">
        <span className="pulse-dot" />
        systems nominal
      </div>
      <div className="flex items-center gap-2">
        <Activity size={13} />
        session uptime {uptime}
      </div>
    </footer>
  )
}
