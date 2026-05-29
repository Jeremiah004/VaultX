import { useState, useEffect } from "react";
import {
  LayoutDashboard, TrendingUp, ArrowUpRight, ArrowDownRight,
  Wallet, Bell, Search, Menu, ChevronRight, Shield,
  Zap, Crown, Star, ArrowUp, Clock, CheckCircle2,
  BarChart3, Settings, Users, LogOut, Download, Eye, EyeOff,
  RefreshCw, Plus, Filter, PanelLeftClose
} from "lucide-react";

const SIDEBAR_WIDTH = 240;

const NAV_ITEMS = [
  { icon: LayoutDashboard, label: "Dashboard", active: true },
  { icon: TrendingUp, label: "Portfolio" },
  { icon: BarChart3, label: "Analytics" },
  { icon: Wallet, label: "Wallet" },
  { icon: Users, label: "Referrals" },
  { icon: Settings, label: "Settings" },
];

const PACKAGES = [
  {
    tier: "Basic",
    icon: Shield,
    range: "₦5,000 – ₦20,000",
    roi: "5%",
    duration: "3 Months",
    color: "slate",
    accent: "#64748b",
    features: ["Capital Protection", "Monthly Reports", "Email Support", "Basic Analytics"],
    popular: false,
  },
  {
    tier: "Standard",
    icon: Zap,
    range: "₦50,000 – ₦100,000",
    roi: "9%",
    duration: "6 Months",
    color: "emerald",
    accent: "#10b981",
    features: ["Priority Allocation", "Bi-weekly Reports", "Dedicated Manager", "Advanced Analytics"],
    popular: true,
  },
  {
    tier: "Premium",
    icon: Star,
    range: "₦250,000 – ₦500,000",
    roi: "14%",
    duration: "9 Months",
    color: "amber",
    accent: "#d4a017",
    features: ["Exclusive Instruments", "Weekly Reports", "Private Advisor", "Real-time Dashboard"],
    popular: false,
  },
  {
    tier: "Executive",
    icon: Crown,
    range: "₦1,000,000+",
    roi: "20%",
    duration: "12 Months",
    color: "gold",
    accent: "#b8860b",
    features: ["White-glove Service", "Daily Reports", "C-Suite Access", "Custom Strategy"],
    popular: false,
  },
];

const TRANSACTIONS = [
  { id: "TXN-9821", type: "Deposit", amount: "+₦350,000.00", plan: "Premium", date: "May 28, 2026", status: "completed" },
  { id: "TXN-9820", type: "Return", amount: "+₦45,000.00", plan: "Standard", date: "May 27, 2026", status: "completed" },
  { id: "TXN-9819", type: "Withdrawal", amount: "-₦75,000.00", plan: "Wallet", date: "May 25, 2026", status: "pending" },
  { id: "TXN-9818", type: "Deposit", amount: "+₦80,000.00", plan: "Standard", date: "May 22, 2026", status: "completed" },
  { id: "TXN-9817", type: "Return", amount: "+₦2,500.00", plan: "Basic", date: "May 20, 2026", status: "completed" },
  { id: "TXN-9816", type: "Withdrawal", amount: "-₦15,000.00", plan: "Wallet", date: "May 18, 2026", status: "pending" },
  { id: "TXN-9815", type: "Deposit", amount: "+₦12,000.00", plan: "Basic", date: "May 15, 2026", status: "completed" },
];

const STATS = [
  { label: "Total Returns", value: "+₦62,500", change: "+12.4%", up: true },
  { label: "Active Plans", value: "2", change: "+1 this month", up: true },
  { label: "Pending Withdraw", value: "₦90,000", change: "2 requests", up: null },
  { label: "Portfolio Growth", value: "18.7%", change: "+2.3% vs last month", up: true },
];

export default function Dashboard() {
  const [sidebarOpen, setSidebarOpen] = useState(true);
  const [balanceHidden, setBalanceHidden] = useState(false);
  const [selectedPlan, setSelectedPlan] = useState(null);
  const [activeNav, setActiveNav] = useState("Dashboard");

  useEffect(() => {
    const mq = window.matchMedia("(max-width: 768px)");
    const sync = () => setSidebarOpen(!mq.matches);
    sync();
    mq.addEventListener("change", sync);
    return () => mq.removeEventListener("change", sync);
  }, []);

  return (
    <div style={{ fontFamily: "'DM Sans', 'Outfit', sans-serif", background: "#0a0f1e", minHeight: "100vh", color: "#e2e8f0" }}>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=DM+Sans:wght@300;400;500;600&family=DM+Mono:wght@400;500&display=swap');
        * { box-sizing: border-box; margin: 0; padding: 0; }
        ::-webkit-scrollbar { width: 4px; }
        ::-webkit-scrollbar-track { background: #0f172a; }
        ::-webkit-scrollbar-thumb { background: #1e3a5f; border-radius: 4px; }

        .nav-item {
          display: flex; align-items: center; gap: 12px; padding: 11px 16px;
          border-radius: 10px; cursor: pointer; transition: all 0.2s ease;
          color: #64748b; font-size: 14px; font-weight: 500; border: none;
          background: none; width: 100%; text-align: left;
        }
        .nav-item:hover { background: rgba(16,185,129,0.08); color: #94a3b8; }
        .nav-item.active { background: rgba(16,185,129,0.12); color: #10b981; }
        .nav-item.active svg { color: #10b981; }

        .plan-card {
          background: #0f172a; border: 1px solid #1e293b; border-radius: 16px;
          padding: 28px 24px; transition: all 0.25s ease; cursor: pointer; position: relative; overflow: hidden;
        }
        .plan-card:hover { transform: translateY(-4px); border-color: #334155; }
        .plan-card.selected { border-color: #10b981; box-shadow: 0 0 0 1px #10b981; }

        .btn-primary {
          background: linear-gradient(135deg, #10b981, #059669);
          color: white; border: none; padding: 11px 22px; border-radius: 10px;
          font-size: 14px; font-weight: 600; cursor: pointer;
          transition: all 0.2s ease; font-family: inherit; letter-spacing: 0.01em;
        }
        .btn-primary:hover { transform: translateY(-1px); filter: brightness(1.1); }
        .btn-primary:active { transform: translateY(0); }

        .btn-ghost {
          background: rgba(16,185,129,0.1); color: #10b981; border: 1px solid rgba(16,185,129,0.25);
          padding: 11px 22px; border-radius: 10px; font-size: 14px; font-weight: 600;
          cursor: pointer; transition: all 0.2s ease; font-family: inherit;
        }
        .btn-ghost:hover { background: rgba(16,185,129,0.18); }

        .stat-card {
          background: #0f172a; border: 1px solid #1e293b; border-radius: 14px;
          padding: 20px; transition: all 0.2s ease;
        }
        .stat-card:hover { border-color: #334155; }

        .badge-popular {
          background: linear-gradient(135deg, #10b981, #059669);
          color: white; font-size: 11px; font-weight: 700; padding: 4px 10px;
          border-radius: 20px; letter-spacing: 0.05em; text-transform: uppercase;
        }
        .badge-gold {
          background: linear-gradient(135deg, #d4a017, #b8860b);
          color: white; font-size: 11px; font-weight: 700; padding: 4px 10px;
          border-radius: 20px; letter-spacing: 0.05em; text-transform: uppercase;
        }

        .tx-row { border-bottom: 1px solid #1e293b; transition: background 0.15s ease; }
        .tx-row:last-child { border-bottom: none; }
        .tx-row:hover { background: rgba(255,255,255,0.02); }

        .status-completed {
          background: rgba(16,185,129,0.12); color: #10b981;
          padding: 4px 12px; border-radius: 20px; font-size: 12px; font-weight: 600;
          display: inline-flex; align-items: center; gap: 5px;
        }
        .status-pending {
          background: rgba(245,158,11,0.12); color: #f59e0b;
          padding: 4px 12px; border-radius: 20px; font-size: 12px; font-weight: 600;
          display: inline-flex; align-items: center; gap: 5px;
        }

        .sidebar {
          transform: translateX(-100%);
          transition: transform 0.3s ease;
        }
        .sidebar.open {
          transform: translateX(0);
        }

        .sidebar-overlay {
          display: none; position: fixed; inset: 0; background: rgba(0,0,0,0.6);
          z-index: 40; backdrop-filter: blur(2px);
        }
        @media (max-width: 768px) {
          .sidebar-overlay.open { display: block; }
        }

        .main-content {
          margin-left: 0;
          transition: margin-left 0.3s ease;
          min-width: 0;
        }
        @media (min-width: 769px) {
          .main-content.sidebar-visible {
            margin-left: ${SIDEBAR_WIDTH}px;
          }
        }

        .packages-grid {
          display: grid;
          grid-template-columns: repeat(4, minmax(0, 1fr));
          gap: 16px;
          margin-bottom: 36px;
        }
        @media (max-width: 1100px) {
          .packages-grid { grid-template-columns: repeat(2, minmax(0, 1fr)); }
        }
        @media (max-width: 640px) {
          .packages-grid { grid-template-columns: 1fr; }
        }

        .plan-card { min-height: 100%; display: flex; flex-direction: column; }
        .plan-card .select-btn { margin-top: auto; }

        .sidebar-close {
          margin-left: auto; background: none; border: none; color: #64748b;
          cursor: pointer; padding: 4px; display: flex; border-radius: 8px;
          transition: color 0.2s, background 0.2s;
        }
        .sidebar-close:hover { color: #94a3b8; background: rgba(255,255,255,0.05); }

        .glow-dot { width: 8px; height: 8px; border-radius: 50%; background: #10b981; display: inline-block; animation: pulse 2s infinite; }
        @keyframes pulse { 0%,100% { opacity: 1; } 50% { opacity: 0.4; } }

        .hero-card {
          background: linear-gradient(135deg, #0f172a 0%, #1a2744 50%, #0f2027 100%);
          border: 1px solid #1e3a5f; border-radius: 20px; padding: 32px 36px;
          position: relative; overflow: hidden;
        }
        .hero-card::before {
          content: ''; position: absolute; top: -60px; right: -60px;
          width: 200px; height: 200px; border-radius: 50%;
          background: radial-gradient(circle, rgba(16,185,129,0.08) 0%, transparent 70%);
        }

        .select-btn {
          width: 100%; padding: 12px; border-radius: 10px; font-size: 14px; font-weight: 600;
          cursor: pointer; transition: all 0.2s ease; font-family: inherit; margin-top: 20px;
          border: 1px solid;
        }
        .select-btn.emerald {
          background: rgba(16,185,129,0.1); color: #10b981; border-color: rgba(16,185,129,0.3);
        }
        .select-btn.emerald:hover { background: rgba(16,185,129,0.2); }
        .select-btn.selected-em {
          background: linear-gradient(135deg, #10b981, #059669); color: white; border-color: transparent;
        }
        .select-btn.slate { background: rgba(100,116,139,0.1); color: #94a3b8; border-color: rgba(100,116,139,0.3); }
        .select-btn.slate:hover { background: rgba(100,116,139,0.2); }
        .select-btn.amber { background: rgba(212,160,23,0.1); color: #d4a017; border-color: rgba(212,160,23,0.3); }
        .select-btn.amber:hover { background: rgba(212,160,23,0.2); }
        .select-btn.gold { background: rgba(184,134,11,0.1); color: #e8b84b; border-color: rgba(184,134,11,0.3); }
        .select-btn.gold:hover { background: rgba(184,134,11,0.2); }

        .mini-chart { display: flex; align-items: flex-end; gap: 3px; height: 32px; }
        .mini-bar { border-radius: 2px 2px 0 0; width: 6px; transition: opacity 0.2s; }
        .mini-bar:hover { opacity: 0.8; }
      `}</style>

      {/* Sidebar Overlay (mobile) */}
      <div
        className={`sidebar-overlay ${sidebarOpen ? "open" : ""}`}
        onClick={() => setSidebarOpen(false)}
        aria-hidden={!sidebarOpen}
      />

      {/* Sidebar */}
      <aside
        className={`sidebar ${sidebarOpen ? "open" : ""}`}
        style={{
          position: "fixed", left: 0, top: 0, bottom: 0, width: SIDEBAR_WIDTH,
          background: "#080d1a", borderRight: "1px solid #1e293b",
          display: "flex", flexDirection: "column", zIndex: 50, padding: "24px 16px",
        }}
      >
        {/* Logo */}
        <div style={{ display: "flex", alignItems: "center", gap: 10, padding: "0 8px", marginBottom: 32 }}>
          <div style={{ width: 34, height: 34, borderRadius: 10, background: "linear-gradient(135deg,#10b981,#059669)", display: "flex", alignItems: "center", justifyContent: "center" }}>
            <TrendingUp size={18} color="white" strokeWidth={2.5} />
          </div>
          <div style={{ flex: 1, minWidth: 0 }}>
            <div style={{ fontSize: 16, fontWeight: 700, color: "#e2e8f0", letterSpacing: "-0.02em" }}>VaultX</div>
            <div style={{ fontSize: 11, color: "#475569", letterSpacing: "0.08em", textTransform: "uppercase" }}>Investments</div>
          </div>
          <button
            type="button"
            className="sidebar-close"
            onClick={() => setSidebarOpen(false)}
            aria-label="Close sidebar"
          >
            <PanelLeftClose size={20} />
          </button>
        </div>

        {/* Nav */}
        <nav style={{ flex: 1 }}>
          <div style={{ fontSize: 10, color: "#334155", fontWeight: 600, letterSpacing: "0.12em", textTransform: "uppercase", padding: "0 8px", marginBottom: 8 }}>Main Menu</div>
          {NAV_ITEMS.map(({ icon: Icon, label }) => (
            <button key={label} className={`nav-item ${activeNav === label ? "active" : ""}`} onClick={() => {
              setActiveNav(label);
              if (window.matchMedia("(max-width: 768px)").matches) setSidebarOpen(false);
            }}>
              <Icon size={17} strokeWidth={2} />
              {label}
            </button>
          ))}
        </nav>

        {/* Bottom */}
        <div style={{ borderTop: "1px solid #1e293b", paddingTop: 16 }}>
          <div style={{ display: "flex", alignItems: "center", gap: 10, padding: "8px 8px" }}>
            <div style={{ width: 34, height: 34, borderRadius: "50%", background: "linear-gradient(135deg, #1e3a5f, #0f2847)", display: "flex", alignItems: "center", justifyContent: "center", fontSize: 13, fontWeight: 700, color: "#10b981", border: "1px solid #1e3a5f" }}>JD</div>
            <div>
              <div style={{ fontSize: 13, fontWeight: 600, color: "#cbd5e1" }}>James D.</div>
              <div style={{ fontSize: 11, color: "#475569" }}>Premium Member</div>
            </div>
          </div>
          <button className="nav-item" style={{ marginTop: 4 }}>
            <LogOut size={17} strokeWidth={2} />
            Sign Out
          </button>
        </div>
      </aside>

      {/* Main */}
      <div className={`main-content ${sidebarOpen ? "sidebar-visible" : ""}`}>

        {/* Header */}
        <header style={{ background: "rgba(8,13,26,0.95)", backdropFilter: "blur(12px)", borderBottom: "1px solid #1e293b", padding: "0 24px", height: 64, display: "flex", alignItems: "center", justifyContent: "space-between", position: "sticky", top: 0, zIndex: 30 }}>
          <div style={{ display: "flex", alignItems: "center", gap: 16 }}>
            <button
              type="button"
              className="menu-btn"
              style={{ background: "none", border: "none", color: "#64748b", cursor: "pointer", padding: 4, display: "flex" }}
              onClick={() => setSidebarOpen(true)}
              aria-label="Open sidebar"
            >
              <Menu size={22} />
            </button>
            <div style={{ position: "relative" }}>
              <Search size={15} style={{ position: "absolute", left: 12, top: "50%", transform: "translateY(-50%)", color: "#475569" }} />
              <input placeholder="Search..." style={{ background: "#0f172a", border: "1px solid #1e293b", borderRadius: 10, padding: "8px 12px 8px 36px", color: "#94a3b8", fontSize: 13, outline: "none", width: 200, fontFamily: "inherit" }} />
            </div>
          </div>
          <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
            <div style={{ display: "flex", alignItems: "center", gap: 6, padding: "6px 12px", background: "rgba(16,185,129,0.08)", borderRadius: 8, border: "1px solid rgba(16,185,129,0.15)" }}>
              <span className="glow-dot" />
              <span style={{ fontSize: 12, color: "#10b981", fontWeight: 600 }}>Live</span>
            </div>
            <button style={{ position: "relative", background: "#0f172a", border: "1px solid #1e293b", borderRadius: 10, padding: 8, cursor: "pointer", display: "flex" }}>
              <Bell size={18} color="#64748b" />
              <span style={{ position: "absolute", top: 6, right: 6, width: 7, height: 7, borderRadius: "50%", background: "#ef4444", border: "2px solid #080d1a" }} />
            </button>
            <div style={{ width: 36, height: 36, borderRadius: "50%", background: "linear-gradient(135deg,#10b981,#059669)", display: "flex", alignItems: "center", justifyContent: "center", fontSize: 13, fontWeight: 700, color: "white" }}>JD</div>
          </div>
        </header>

        {/* Content */}
        <main style={{ padding: "28px 24px", maxWidth: 1440, margin: "0 auto", width: "100%" }}>

          {/* Page Title */}
          <div style={{ marginBottom: 28 }}>
            <h1 style={{ fontSize: 22, fontWeight: 700, color: "#f1f5f9", letterSpacing: "-0.03em" }}>Investment Dashboard</h1>
            <p style={{ fontSize: 13, color: "#475569", marginTop: 4 }}>Friday, May 29, 2026 · Welcome back, James</p>
          </div>

          {/* Hero Balance Card */}
          <div className="hero-card" style={{ marginBottom: 24 }}>
            <div style={{ display: "flex", flexWrap: "wrap", justifyContent: "space-between", alignItems: "flex-start", gap: 20 }}>
              <div>
                <div style={{ display: "flex", alignItems: "center", gap: 8, marginBottom: 10 }}>
                  <span style={{ fontSize: 12, color: "#64748b", fontWeight: 500, letterSpacing: "0.06em", textTransform: "uppercase" }}>Total Portfolio Balance</span>
                  <button onClick={() => setBalanceHidden(!balanceHidden)} style={{ background: "none", border: "none", cursor: "pointer", color: "#475569", display: "flex", padding: 2 }}>
                    {balanceHidden ? <EyeOff size={14} /> : <Eye size={14} />}
                  </button>
                </div>
                <div style={{ fontSize: 42, fontWeight: 700, color: "#f1f5f9", letterSpacing: "-0.04em", fontFamily: "'DM Mono', monospace" }}>
                  {balanceHidden ? "••••••••" : "₦342,500.00"}
                </div>
                <div style={{ display: "flex", alignItems: "center", gap: 6, marginTop: 8 }}>
                  <div style={{ display: "flex", alignItems: "center", gap: 4, background: "rgba(16,185,129,0.12)", padding: "4px 10px", borderRadius: 20 }}>
                    <ArrowUpRight size={13} color="#10b981" />
                    <span style={{ fontSize: 13, color: "#10b981", fontWeight: 600 }}>+₦42,500 (14.8%)</span>
                  </div>
                  <span style={{ fontSize: 12, color: "#475569" }}>this month</span>
                </div>
              </div>
              <div style={{ display: "flex", flexDirection: "column", gap: 10, alignItems: "flex-end" }}>
                <div style={{ display: "flex", gap: 10 }}>
                  <button className="btn-ghost" style={{ display: "flex", alignItems: "center", gap: 7 }}>
                    <Download size={15} /> Withdraw
                  </button>
                  <button className="btn-primary" style={{ display: "flex", alignItems: "center", gap: 7 }}>
                    <Plus size={15} /> Deposit
                  </button>
                </div>
                <div style={{ display: "flex", gap: 20 }}>
                  <div style={{ textAlign: "right" }}>
                    <div style={{ fontSize: 11, color: "#475569", marginBottom: 2 }}>Invested</div>
                    <div style={{ fontSize: 15, fontWeight: 700, color: "#e2e8f0", fontFamily: "'DM Mono', monospace" }}>₦280,000</div>
                  </div>
                  <div style={{ textAlign: "right" }}>
                    <div style={{ fontSize: 11, color: "#475569", marginBottom: 2 }}>Returns</div>
                    <div style={{ fontSize: 15, fontWeight: 700, color: "#10b981", fontFamily: "'DM Mono', monospace" }}>+₦62,500</div>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Stats Row */}
          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(180px,1fr))", gap: 14, marginBottom: 32 }}>
            {STATS.map(({ label, value, change, up }) => (
              <div key={label} className="stat-card">
                <div style={{ fontSize: 12, color: "#475569", marginBottom: 8, fontWeight: 500 }}>{label}</div>
                <div style={{ fontSize: 22, fontWeight: 700, color: "#f1f5f9", letterSpacing: "-0.02em", fontFamily: up !== null ? "'DM Mono', monospace" : "inherit" }}>{value}</div>
                <div style={{ display: "flex", alignItems: "center", gap: 4, marginTop: 6 }}>
                  {up === true && <ArrowUpRight size={12} color="#10b981" />}
                  {up === false && <ArrowDownRight size={12} color="#ef4444" />}
                  <span style={{ fontSize: 12, color: up === true ? "#10b981" : up === false ? "#ef4444" : "#64748b", fontWeight: 500 }}>{change}</span>
                </div>
              </div>
            ))}
          </div>

          {/* Section Header - Plans */}
          <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", marginBottom: 18 }}>
            <div>
              <h2 style={{ fontSize: 17, fontWeight: 700, color: "#f1f5f9", letterSpacing: "-0.02em" }}>Investment Packages</h2>
              <p style={{ fontSize: 12, color: "#475569", marginTop: 3 }}>Choose a plan that aligns with your financial goals</p>
            </div>
            <button style={{ background: "none", border: "1px solid #1e293b", color: "#64748b", padding: "7px 14px", borderRadius: 8, fontSize: 12, cursor: "pointer", display: "flex", alignItems: "center", gap: 6, fontFamily: "inherit" }}>
              <RefreshCw size={13} /> Compare
            </button>
          </div>

          {/* Plan Cards Grid — 4 tiers */}
          <div className="packages-grid">
            {PACKAGES.map((pkg) => {
              const Icon = pkg.icon;
              const isSelected = selectedPlan === pkg.tier;
              const accentColor = pkg.accent;
              return (
                <div key={pkg.tier} className={`plan-card ${isSelected ? "selected" : ""}`} onClick={() => setSelectedPlan(isSelected ? null : pkg.tier)}
                  style={{ borderColor: isSelected ? accentColor : pkg.popular ? "rgba(16,185,129,0.25)" : "#1e293b" }}>
                  {pkg.popular && (
                    <div style={{ position: "absolute", top: 18, right: 18 }}>
                      <span className="badge-popular">Most Popular</span>
                    </div>
                  )}
                  {pkg.tier === "Executive" && (
                    <div style={{ position: "absolute", top: 18, right: 18 }}>
                      <span className="badge-gold">Elite</span>
                    </div>
                  )}
                  <div style={{ marginBottom: 18 }}>
                    <div style={{ width: 42, height: 42, borderRadius: 12, background: `rgba(${pkg.color === "emerald" ? "16,185,129" : pkg.color === "amber" ? "212,160,23" : pkg.color === "gold" ? "184,134,11" : "100,116,139"},0.12)`, display: "flex", alignItems: "center", justifyContent: "center", marginBottom: 14 }}>
                      <Icon size={20} color={accentColor} strokeWidth={2} />
                    </div>
                    <div style={{ fontSize: 16, fontWeight: 700, color: "#e2e8f0", letterSpacing: "-0.01em" }}>{pkg.tier}</div>
                    <div style={{ fontSize: 12, color: "#475569", marginTop: 4 }}>{pkg.range}</div>
                  </div>

                  <div style={{ marginBottom: 18 }}>
                    <div style={{ display: "flex", alignItems: "baseline", gap: 6 }}>
                      <span style={{ fontSize: 34, fontWeight: 800, color: accentColor, fontFamily: "'DM Mono', monospace", letterSpacing: "-0.04em" }}>{pkg.roi}</span>
                      <span style={{ fontSize: 13, color: "#475569" }}>/ month</span>
                    </div>
                    <div style={{ fontSize: 12, color: "#475569", marginTop: 4 }}>{pkg.duration} lock-in period</div>
                  </div>

                  <div style={{ borderTop: "1px solid #1e293b", paddingTop: 16, marginBottom: 4 }}>
                    {pkg.features.map(f => (
                      <div key={f} style={{ display: "flex", alignItems: "center", gap: 8, marginBottom: 8 }}>
                        <CheckCircle2 size={14} color={accentColor} />
                        <span style={{ fontSize: 13, color: "#94a3b8" }}>{f}</span>
                      </div>
                    ))}
                  </div>

                  <button
                    type="button"
                    className={`select-btn ${isSelected ? "selected-em" : pkg.color}`}
                    style={isSelected ? { background: `linear-gradient(135deg, ${accentColor}, ${accentColor}cc)`, color: "white", borderColor: "transparent" } : {}}
                    onClick={(e) => e.stopPropagation()}
                  >
                    {isSelected ? "✓ Plan Selected" : "Select Plan"} <ChevronRight size={14} style={{ display: "inline", verticalAlign: -2 }} />
                  </button>
                </div>
              );
            })}
          </div>

          {/* Transaction History */}
          <div>
            <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", marginBottom: 18 }}>
              <div>
                <h2 style={{ fontSize: 17, fontWeight: 700, color: "#f1f5f9", letterSpacing: "-0.02em" }}>Transaction History</h2>
                <p style={{ fontSize: 12, color: "#475569", marginTop: 3 }}>{TRANSACTIONS.length} recent transactions</p>
              </div>
              <div style={{ display: "flex", gap: 8 }}>
                <button style={{ background: "none", border: "1px solid #1e293b", color: "#64748b", padding: "7px 14px", borderRadius: 8, fontSize: 12, cursor: "pointer", display: "flex", alignItems: "center", gap: 6, fontFamily: "inherit" }}>
                  <Filter size={13} /> Filter
                </button>
                <button style={{ background: "none", border: "1px solid #1e293b", color: "#64748b", padding: "7px 14px", borderRadius: 8, fontSize: 12, cursor: "pointer", display: "flex", alignItems: "center", gap: 6, fontFamily: "inherit" }}>
                  <Download size={13} /> Export
                </button>
              </div>
            </div>

            <div style={{ background: "#0f172a", border: "1px solid #1e293b", borderRadius: 16, overflow: "hidden" }}>
              {/* Table Head */}
              <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr 1fr 1fr 1fr", padding: "14px 20px", borderBottom: "1px solid #1e293b", background: "#080d1a" }}>
                {["Transaction ID", "Type", "Amount", "Plan", "Status"].map(h => (
                  <span key={h} style={{ fontSize: 11, color: "#475569", fontWeight: 600, letterSpacing: "0.08em", textTransform: "uppercase" }}>{h}</span>
                ))}
              </div>

              {/* Rows */}
              {TRANSACTIONS.map((tx) => (
                <div key={tx.id} className="tx-row" style={{ display: "grid", gridTemplateColumns: "1fr 1fr 1fr 1fr 1fr", padding: "16px 20px", alignItems: "center" }}>
                  <span style={{ fontSize: 13, color: "#64748b", fontFamily: "'DM Mono', monospace" }}>{tx.id}</span>
                  <div style={{ display: "flex", alignItems: "center", gap: 7 }}>
                    <div style={{ width: 28, height: 28, borderRadius: 8, background: tx.type === "Return" ? "rgba(16,185,129,0.1)" : tx.type === "Deposit" ? "rgba(56,189,248,0.1)" : "rgba(239,68,68,0.1)", display: "flex", alignItems: "center", justifyContent: "center" }}>
                      {tx.type === "Return" ? <ArrowUpRight size={13} color="#10b981" /> : tx.type === "Deposit" ? <ArrowUp size={13} color="#38bdf8" /> : <ArrowDownRight size={13} color="#ef4444" />}
                    </div>
                    <span style={{ fontSize: 13, color: "#94a3b8", fontWeight: 500 }}>{tx.type}</span>
                  </div>
                  <span style={{ fontSize: 13, fontWeight: 700, fontFamily: "'DM Mono', monospace", color: tx.amount.startsWith("+") ? "#10b981" : "#ef4444" }}>{tx.amount}</span>
                  <span style={{ fontSize: 12, color: "#64748b", background: "#1e293b", padding: "4px 10px", borderRadius: 6, display: "inline-block", width: "fit-content" }}>{tx.plan}</span>
                  <span className={tx.status === "completed" ? "status-completed" : "status-pending"}>
                    {tx.status === "completed" ? <CheckCircle2 size={11} /> : <Clock size={11} />}
                    {tx.status === "completed" ? "Completed" : "Pending"}
                  </span>
                </div>
              ))}
            </div>

            {/* Pagination */}
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", padding: "16px 0", marginTop: 4 }}>
              <span style={{ fontSize: 12, color: "#475569" }}>Showing 7 of 142 transactions</span>
              <div style={{ display: "flex", gap: 6 }}>
                {["1","2","3","...","14"].map(p => (
                  <button key={p} style={{ width: 32, height: 32, borderRadius: 8, background: p === "1" ? "rgba(16,185,129,0.15)" : "#0f172a", border: p === "1" ? "1px solid rgba(16,185,129,0.3)" : "1px solid #1e293b", color: p === "1" ? "#10b981" : "#475569", fontSize: 13, fontWeight: p === "1" ? 700 : 400, cursor: "pointer", fontFamily: "inherit" }}>{p}</button>
                ))}
              </div>
            </div>
          </div>

          {/* Footer */}
          <div style={{ borderTop: "1px solid #1e293b", marginTop: 16, paddingTop: 20, display: "flex", justifyContent: "space-between", flexWrap: "wrap", gap: 8 }}>
            <span style={{ fontSize: 12, color: "#334155" }}>© 2026 VaultX Investments · All rights reserved</span>
            <span style={{ fontSize: 12, color: "#334155" }}>Regulated · Secured · Insured</span>
          </div>
        </main>
      </div>
    </div>
  );
}