import { useState } from "react"
import {
  LayoutDashboard,
  Users,
  Shield,
  Key,
  Settings,
  Bell,
  Search,
  ChevronLeft,
  ChevronRight,
  LogOut,
  Menu,
  Download,
  Filter,
  X,
  Eye,
  XCircle,
  MoreHorizontal,
  ChevronUp,
  ChevronDown,
  ShieldCheck,
  AlertTriangle,
  Clock,
} from "lucide-react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Card } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Separator } from "@/components/ui/separator"
import { cn } from "@/lib/utils"

// Types
interface Session {
  id: string
  user: { name: string; email: string; initials: string; gradient: string }
  application: string
  status: "active" | "idle" | "failed" | "expired"
  risk: "low" | "medium" | "high"
  ip: string
  location: string
  duration: string
  lastActivity: string
}

// Mock data
const sessions: Session[] = [
  { id: "1", user: { name: "Alex Summers", email: "admin@clsa.com", initials: "AS", gradient: "from-blue-500 to-violet-600" }, application: "CyberArk Vault", status: "active", risk: "low", ip: "192.168.1.105", location: "New York, US", duration: "2h 34m 12s", lastActivity: "Just now" },
  { id: "2", user: { name: "John Smith", email: "j.smith@clsa.com", initials: "JS", gradient: "from-slate-600 to-slate-700" }, application: "Admin Portal", status: "idle", risk: "medium", ip: "10.0.0.42", location: "London, UK", duration: "45m 12s", lastActivity: "15m ago" },
  { id: "3", user: { name: "Mary Wilson", email: "m.wilson@clsa.com", initials: "MW", gradient: "from-green-500 to-emerald-600" }, application: "API Gateway", status: "active", risk: "low", ip: "172.16.0.88", location: "Tokyo, JP", duration: "1h 12m 45s", lastActivity: "2m ago" },
  { id: "4", user: { name: "Kevin Lee", email: "k.lee@clsa.com", initials: "KL", gradient: "from-red-500 to-red-700" }, application: "CyberArk Vault", status: "failed", risk: "high", ip: "192.168.1.210", location: "Beijing, CN", duration: "—", lastActivity: "1h ago" },
  { id: "5", user: { name: "Raj Patel", email: "r.patel@clsa.com", initials: "RP", gradient: "from-slate-600 to-slate-700" }, application: "Admin Portal", status: "active", risk: "low", ip: "10.0.0.15", location: "Singapore, SG", duration: "3h 08m 22s", lastActivity: "30s ago" },
  { id: "6", user: { name: "Tom Davis", email: "t.davis@clsa.com", initials: "TD", gradient: "from-amber-500 to-orange-600" }, application: "API Gateway", status: "idle", risk: "medium", ip: "172.16.0.92", location: "Sydney, AU", duration: "28m 05s", lastActivity: "42m ago" },
  { id: "7", user: { name: "Amy Wong", email: "a.wong@clsa.com", initials: "AW", gradient: "from-slate-600 to-slate-700" }, application: "CyberArk Vault", status: "active", risk: "low", ip: "192.168.1.55", location: "Toronto, CA", duration: "56m 33s", lastActivity: "5m ago" },
  { id: "8", user: { name: "Sarah Chen", email: "s.chen@clsa.com", initials: "SC", gradient: "from-violet-500 to-purple-600" }, application: "Admin Portal", status: "expired", risk: "low", ip: "10.0.0.28", location: "Frankfurt, DE", duration: "4h 22m 10s", lastActivity: "2h ago" },
]

const navItems = [
  { icon: LayoutDashboard, label: "Dashboard", href: "#" },
  { icon: Users, label: "Sessions", href: "#", badge: "142" },
  { icon: Shield, label: "Anomalies", href: "#", badge: "8", badgeVariant: "warning" as const },
  { icon: Clock, label: "Audit Log", href: "#" },
]

// Components
function StatusBadge({ status }: { status: Session["status"] }) {
  const styles = {
    active: "bg-green-500/15 text-green-500",
    idle: "bg-amber-500/15 text-amber-500",
    failed: "bg-red-500/15 text-red-500",
    expired: "bg-slate-500/15 text-slate-400",
  }
  return (
    <span className={cn("inline-flex items-center gap-1.5 px-2 py-1 rounded-full text-xs font-medium", styles[status])}>
      <span className="w-1.5 h-1.5 rounded-full bg-current" />
      {status.charAt(0).toUpperCase() + status.slice(1)}
    </span>
  )
}

function RiskBadge({ risk }: { risk: Session["risk"] }) {
  const styles = {
    low: "bg-green-500/15 text-green-500",
    medium: "bg-amber-500/15 text-amber-500",
    high: "bg-red-500/15 text-red-500",
  }
  return (
    <span className={cn("inline-flex items-center gap-1 px-1.5 py-0.5 rounded text-xs font-semibold uppercase tracking-wide", styles[risk])}>
      {risk}
    </span>
  )
}

function FilterTag({ label, onRemove }: { label: string; onRemove: () => void }) {
  return (
    <span className="inline-flex items-center gap-1.5 bg-blue-500/15 text-blue-400 px-2.5 py-1.5 rounded-md text-xs">
      {label}
      <button onClick={onRemove} className="hover:bg-blue-400/20 rounded p-0.5">
        <X className="w-3 h-3" />
      </button>
    </span>
  )
}

function Checkbox({ checked, onChange }: { checked: boolean; onChange: () => void }) {
  return (
    <button
      onClick={onChange}
      className={cn(
        "w-[18px] h-[18px] rounded border-2 border-slate-600 flex items-center justify-center transition-colors",
        checked && "bg-blue-500 border-blue-500"
      )}
    >
      {checked && <svg className="w-3 h-3 text-white" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3"><polyline points="20 6 9 17 4 12" /></svg>}
    </button>
  )
}

function SortIcon({ direction }: { direction?: "asc" | "desc" }) {
  if (!direction) return <span className="text-slate-600 ml-1">↕</span>
  return direction === "asc"
    ? <ChevronUp className="w-3 h-3 ml-1 text-blue-400" />
    : <ChevronDown className="w-3 h-3 ml-1 text-blue-400" />
}

function App() {
  const [collapsed, setCollapsed] = useState(false)
  const [selectedIds, setSelectedIds] = useState<Set<string>>(new Set(["1"]))
  const [sortField, setSortField] = useState<string | null>(null)
  const [sortDir, setSortDir] = useState<"asc" | "desc" | null>(null)

  const toggleSelect = (id: string) => {
    const next = new Set(selectedIds)
    if (next.has(id)) next.delete(id)
    else next.add(id)
    setSelectedIds(next)
  }

  const toggleSort = (field: string) => {
    if (sortField === field) {
      if (sortDir === "asc") setSortDir("desc")
      else { setSortField(null); setSortDir(null) }
    } else {
      setSortField(field)
      setSortDir("asc")
    }
  }

  const activeFilters = [
    { key: "status", label: "Status: Active" },
    { key: "app", label: "App: Vault" },
  ]
  const removeFilter = (key: string) => console.log("remove", key)

  return (
    <div className="min-h-screen bg-slate-950 text-slate-50 flex">
      {/* Sidebar */}
      <aside className={cn(
        "bg-slate-900 border-r border-slate-800 flex flex-col fixed top-16 left-0 bottom-0 transition-all duration-200 z-40",
        collapsed ? "w-16" : "w-60"
      )}>
        <div className="p-4 flex-1 overflow-y-auto">
          <div className="space-y-6">
            <div className="space-y-1">
              {!collapsed && <p className="text-[10px] uppercase tracking-widest text-slate-500 px-3 mb-2">Main</p>}
              {[{ icon: LayoutDashboard, label: "Dashboard", href: "#" }, { icon: Users, label: "Sessions", href: "#", badge: "142" }, { icon: Shield, label: "Export Report", href: "#" }].map(item => (
                <a key={item.label} href={item.href} className={cn(
                  "flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm text-slate-400 hover:bg-slate-800 hover:text-slate-200 transition-colors border-l-[3px] border-transparent",
                  item.label === "Sessions" && "bg-blue-500/10 text-blue-400 border-l-blue-500"
                )}>
                  <item.icon className="w-[18px] h-[18px] flex-shrink-0" />
                  {!collapsed && <span className="flex-1">{item.label}</span>}
                  {!collapsed && item.badge && (
                    <span className="text-[10px] font-semibold bg-red-500 text-white px-1.5 py-0.5 rounded-full">{item.badge}</span>
                  )}
                </a>
              ))}
            </div>
            <div className="space-y-1">
              {!collapsed && <p className="text-[10px] uppercase tracking-widest text-slate-500 px-3 mb-2">Security</p>}
              {[{ icon: ShieldCheck, label: "Anomalies", badge: "8", badgeVariant: "warning" }, { icon: Clock, label: "Audit Log" }].map(item => (
                <a key={item.label} href="#" className="flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm text-slate-400 hover:bg-slate-800 hover:text-slate-200 transition-colors border-l-[3px] border-transparent">
                  <item.icon className="w-[18px] h-[18px] flex-shrink-0" />
                  {!collapsed && <span className="flex-1">{item.label}</span>}
                  {!collapsed && item.badge && (
                    <span className={cn("text-[10px] font-semibold px-1.5 py-0.5 rounded-full",
                      item.badgeVariant === "warning" ? "bg-amber-500 text-black" : "bg-red-500 text-white"
                    )}>{item.badge}</span>
                  )}
                </a>
              ))}
            </div>
            <div className="space-y-1">
              {!collapsed && <p className="text-[10px] uppercase tracking-widest text-slate-500 px-3 mb-2">System</p>}
              <a href="#" className="flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm text-slate-400 hover:bg-slate-800 hover:text-slate-200 transition-colors border-l-[3px] border-transparent">
                <Settings className="w-[18px] h-[18px] flex-shrink-0" />
                {!collapsed && <span>Settings</span>}
              </a>
            </div>
          </div>
        </div>
        <div className="p-4 border-t border-slate-800">
          <button onClick={() => setCollapsed(!collapsed)} className="w-full flex items-center justify-center p-2 rounded-lg text-slate-500 hover:bg-slate-800 hover:text-slate-300 transition-colors">
            {collapsed ? <ChevronRight className="w-4 h-4" /> : <><ChevronLeft className="w-4 h-4" /><span className="ml-2 text-xs">Collapse</span></>}
          </button>
        </div>
      </aside>

      {/* Main */}
      <div className={cn("flex-1 flex flex-col transition-all duration-200", collapsed ? "ml-16" : "ml-60")}>
        {/* Top Nav */}
        <header className="h-16 bg-slate-900 border-b border-slate-800 flex items-center justify-between px-6 fixed top-0 left-0 right-0 z-30">
          <div className="flex items-center gap-4">
            <div className="flex items-center gap-3">
              <div className="w-8 h-8 rounded-lg bg-blue-500 flex items-center justify-center">
                <Shield className="w-5 h-5 text-white" />
              </div>
              <span className="font-bold text-lg">CLSA IAM Portal</span>
            </div>
            <nav className="hidden xl:flex items-center gap-1 ml-8">
              {["Dashboard", "Sessions", "Reports", "Analytics", "Settings"].map((item, i) => (
                <a key={item} href="#" className={cn(
                  "px-4 py-2 rounded-lg text-sm font-medium transition-colors",
                  i === 1 ? "bg-blue-500 text-white" : "text-slate-400 hover:bg-slate-800 hover:text-slate-200"
                )}>{item}</a>
              ))}
            </nav>
          </div>
          <div className="flex items-center gap-4">
            <div className="flex items-center gap-2 bg-slate-800 border border-slate-700 rounded-lg px-3 py-2">
              <Search className="w-4 h-4 text-slate-500" />
              <input placeholder="Search sessions..." className="bg-none border-none outline-none text-sm w-44 text-slate-200 placeholder:text-slate-500" />
            </div>
            <div className="w-9 h-9 rounded-full bg-gradient-to-br from-blue-500 to-violet-600 flex items-center justify-center text-sm font-semibold cursor-pointer">
              KA
            </div>
          </div>
        </header>

        {/* Content */}
        <main className="flex-1 pt-16 px-6 pb-6 bg-slate-950">
          {/* Page Header */}
          <div className="flex items-start justify-between mb-6">
            <div>
              <h1 className="text-2xl font-bold">Sessions</h1>
              <p className="text-slate-400 text-sm mt-1">12,485 total sessions • Last updated: 2 min ago</p>
            </div>
            <div className="flex items-center gap-3">
              <Button variant="secondary" size="sm" className="gap-2 bg-slate-800 border-slate-700 text-slate-200 hover:bg-slate-700">
                <Download className="w-4 h-4" />
                Export CSV
              </Button>
              <Button size="sm" className="gap-2 bg-blue-500 hover:bg-blue-600 text-white">
                <Download className="w-4 h-4" />
                Export JSON
              </Button>
            </div>
          </div>

          {/* Filter Bar */}
          <div className="bg-slate-900 border border-slate-800 rounded-xl p-4 mb-4 flex flex-wrap gap-6 items-end">
            <div className="space-y-1.5">
              <label className="text-[10px] uppercase tracking-widest text-slate-500">Status</label>
              <select className="bg-slate-800 border border-slate-700 rounded-md px-3 py-2 text-sm text-slate-200 cursor-pointer min-w-[140px] focus:outline-none focus:border-blue-500">
                <option>All Status</option>
                <option>Active</option>
                <option>Idle</option>
                <option>Failed</option>
                <option>Expired</option>
              </select>
            </div>
            <div className="space-y-1.5">
              <label className="text-[10px] uppercase tracking-widest text-slate-500">Application</label>
              <select className="bg-slate-800 border border-slate-700 rounded-md px-3 py-2 text-sm text-slate-200 cursor-pointer min-w-[160px] focus:outline-none focus:border-blue-500">
                <option>All Applications</option>
                <option>CyberArk Vault</option>
                <option>Admin Portal</option>
                <option>API Gateway</option>
              </select>
            </div>
            <div className="space-y-1.5">
              <label className="text-[10px] uppercase tracking-widest text-slate-500">Risk Level</label>
              <select className="bg-slate-800 border border-slate-700 rounded-md px-3 py-2 text-sm text-slate-200 cursor-pointer min-w-[120px] focus:outline-none focus:border-blue-500">
                <option>All Risk</option>
                <option>Low</option>
                <option>Medium</option>
                <option>High</option>
              </select>
            </div>
            <div className="space-y-1.5">
              <label className="text-[10px] uppercase tracking-widest text-slate-500">Date Range</label>
              <div className="flex items-center gap-2">
                <input type="date" defaultValue="2026-04-01" className="bg-slate-800 border border-slate-700 rounded-md px-3 py-2 text-sm text-slate-200 focus:outline-none focus:border-blue-500 w-36" />
                <span className="text-slate-500">to</span>
                <input type="date" defaultValue="2026-04-13" className="bg-slate-800 border border-slate-700 rounded-md px-3 py-2 text-sm text-slate-200 focus:outline-none focus:border-blue-500 w-36" />
              </div>
            </div>
            <div className="w-px h-8 bg-slate-700" />
            <div className="space-y-1.5">
              <label className="text-[10px] uppercase tracking-widest text-slate-500">Search</label>
              <input type="text" placeholder="User, IP, or session ID..." className="bg-slate-800 border border-slate-700 rounded-md px-3 py-2 text-sm text-slate-200 placeholder:text-slate-500 w-56 focus:outline-none focus:border-blue-500" />
            </div>
            <div className="flex items-center gap-2 flex-wrap flex-1 justify-end">
              {activeFilters.map(f => (
                <FilterTag key={f.key} label={f.label} onRemove={() => removeFilter(f.key)} />
              ))}
              {activeFilters.length > 0 && (
                <button className="text-xs text-slate-500 hover:text-slate-300 px-3 py-1.5 border border-slate-700 rounded-md">Clear All</button>
              )}
            </div>
          </div>

          {/* Table Card */}
          <div className="bg-slate-900 border border-slate-800 rounded-xl overflow-hidden">
            {/* Table Header */}
            <div className="flex items-center justify-between px-5 py-4 border-b border-slate-800">
              <div>
                <h2 className="font-semibold">Session Records</h2>
                <p className="text-xs text-slate-500 mt-0.5">Showing 1-10 of 12,485 sessions</p>
              </div>
              <div className="flex items-center gap-4">
                <div className="flex items-center gap-2 bg-slate-800 border border-slate-700 rounded-lg px-3 py-2">
                  <Search className="w-4 h-4 text-slate-500" />
                  <input placeholder="Search in table..." className="bg-none border-none outline-none text-sm w-48 text-slate-200 placeholder:text-slate-500" />
                </div>
                <div className="flex gap-1 bg-slate-800 rounded-lg p-1">
                  <button className="p-1.5 rounded bg-blue-500 text-white" title="Table view">
                    <svg className="w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><line x1="8" y1="6" x2="21" y2="6"/><line x1="8" y1="12" x2="21" y2="12"/><line x1="8" y1="18" x2="21" y2="18"/><line x1="3" y1="6" x2="3.01" y2="6"/><line x1="3" y1="12" x2="3.01" y2="12"/><line x1="3" y1="18" x2="3.01" y2="18"/></svg>
                  </button>
                  <button className="p-1.5 rounded text-slate-500 hover:text-slate-300" title="Card view">
                    <svg className="w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><rect x="3" y="3" width="7" height="7"/><rect x="14" y="3" width="7" height="7"/><rect x="14" y="14" width="7" height="7"/><rect x="3" y="14" width="7" height="7"/></svg>
                  </button>
                </div>
              </div>
            </div>

            {/* Table */}
            <div className="overflow-x-auto">
              <table className="w-full min-w-[1000px]">
                <thead>
                  <tr className="text-left text-[10px] uppercase tracking-wider text-slate-500 bg-slate-800/50">
                    <th className="px-5 py-3 font-semibold w-10"><Checkbox checked={selectedIds.size === sessions.length} onChange={() => selectedIds.size === sessions.length ? setSelectedIds(new Set()) : setSelectedIds(new Set(sessions.map(s => s.id)))} /></th>
                    <th className="px-5 py-3 font-semibold cursor-pointer hover:text-slate-300" onClick={() => toggleSort("user")}>
                      <span className="flex items-center">User <SortIcon direction={sortField === "user" ? sortDir || undefined : undefined} /></span>
                    </th>
                    <th className="px-5 py-3 font-semibold">Application</th>
                    <th className="px-5 py-3 font-semibold cursor-pointer hover:text-slate-300" onClick={() => toggleSort("status")}>
                      <span className="flex items-center">Status <SortIcon direction={sortField === "status" ? sortDir || undefined : undefined} /></span>
                    </th>
                    <th className="px-5 py-3 font-semibold">Risk</th>
                    <th className="px-5 py-3 font-semibold cursor-pointer hover:text-slate-300" onClick={() => toggleSort("ip")}>
                      <span className="flex items-center">IP Address <SortIcon direction={sortField === "ip" ? sortDir || undefined : undefined} /></span>
                    </th>
                    <th className="px-5 py-3 font-semibold">Location</th>
                    <th className="px-5 py-3 font-semibold cursor-pointer hover:text-slate-300" onClick={() => toggleSort("duration")}>
                      <span className="flex items-center">Duration <SortIcon direction={sortField === "duration" ? sortDir || undefined : undefined} /></span>
                    </th>
                    <th className="px-5 py-3 font-semibold">Last Activity</th>
                    <th className="px-5 py-3 font-semibold w-24">Actions</th>
                  </tr>
                </thead>
                <tbody>
                  {sessions.map(session => (
                    <tr key={session.id} className="border-t border-slate-800/50 hover:bg-white/[0.02] transition-colors">
                      <td className="px-5 py-4"><Checkbox checked={selectedIds.has(session.id)} onChange={() => toggleSelect(session.id)} /></td>
                      <td className="px-5 py-4">
                        <div className="flex items-center gap-3">
                          <div className={cn("w-9 h-9 rounded-full bg-gradient-to-br flex items-center justify-center text-xs font-semibold flex-shrink-0", session.user.gradient)}>
                            {session.user.initials}
                          </div>
                          <div>
                            <p className="font-medium text-sm">{session.user.email}</p>
                            <p className="text-xs text-slate-500">{session.user.name}</p>
                          </div>
                        </div>
                      </td>
                      <td className="px-5 py-4 text-sm text-slate-300">{session.application}</td>
                      <td className="px-5 py-4"><StatusBadge status={session.status} /></td>
                      <td className="px-5 py-4"><RiskBadge risk={session.risk} /></td>
                      <td className="px-5 py-4 font-mono text-sm text-slate-400">{session.ip}</td>
                      <td className="px-5 py-4 text-sm text-slate-400">{session.location}</td>
                      <td className="px-5 py-4 font-mono text-sm">{session.duration}</td>
                      <td className="px-5 py-4 text-sm text-slate-400">{session.lastActivity}</td>
                      <td className="px-5 py-4">
                        <div className="flex items-center gap-1">
                          <button className="w-8 h-8 rounded-md flex items-center justify-center text-slate-500 hover:bg-slate-800 hover:text-slate-300 transition-colors" title="View details"><Eye className="w-4 h-4" /></button>
                          <button className="w-8 h-8 rounded-md flex items-center justify-center text-slate-500 hover:bg-slate-800 hover:text-red-400 transition-colors" title="End session"><XCircle className="w-4 h-4" /></button>
                          <button className="w-8 h-8 rounded-md flex items-center justify-center text-slate-500 hover:bg-slate-800 hover:text-slate-300 transition-colors" title="More options"><MoreHorizontal className="w-4 h-4" /></button>
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            {/* Footer */}
            <div className="flex items-center justify-between px-5 py-4 border-t border-slate-800">
              <p className="text-sm text-slate-400">Showing 1-10 of 12,485 sessions</p>
              <div className="flex items-center gap-4">
                <span className="text-sm text-slate-500">Rows per page:</span>
                <select className="bg-slate-800 border border-slate-700 rounded-md px-3 py-1.5 text-sm text-slate-200 cursor-pointer focus:outline-none">
                  <option>25</option>
                  <option>50</option>
                  <option>100</option>
                </select>
                <div className="flex items-center gap-1">
                  <button className="w-9 h-9 rounded-md flex items-center justify-center text-slate-500 bg-slate-800 border border-slate-700 cursor-not-allowed" disabled>
                    <svg className="w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><polyline points="15 18 9 12 15 6" /></svg>
                  </button>
                  <button className="w-9 h-9 rounded-md flex items-center justify-center bg-blue-500 text-white text-sm font-medium">1</button>
                  <button className="w-9 h-9 rounded-md flex items-center justify-center text-slate-400 hover:bg-slate-800 text-sm">2</button>
                  <button className="w-9 h-9 rounded-md flex items-center justify-center text-slate-400 hover:bg-slate-800 text-sm">3</button>
                  <span className="px-1 text-slate-600">...</span>
                  <button className="w-9 h-9 rounded-md flex items-center justify-center text-slate-400 hover:bg-slate-800 text-sm">500</button>
                  <button className="w-9 h-9 rounded-md flex items-center justify-center text-slate-400 bg-slate-800 border border-slate-700 hover:bg-slate-700">
                    <svg className="w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><polyline points="9 18 15 12 9 6" /></svg>
                  </button>
                </div>
              </div>
            </div>
          </div>
        </main>
      </div>
    </div>
  )
}

export default App