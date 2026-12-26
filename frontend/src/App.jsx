
import { useState, useEffect } from "react";
import {
  LayoutDashboard,
  Rocket,
  Server,
  Container,
  Activity,
  Settings,
  Bell,
  Search,
  Menu,
  CheckCircle2,
  AlertTriangle,
  Clock3,
  ArrowUpRight,
  Cpu,
  HardDrive,
  MemoryStick,
  GitBranch,
  Terminal,
  CircleDot,
  Zap,
  Cloud,
} from "lucide-react";
import "./App.css";

const navigation = [
  { name: "Overview", icon: LayoutDashboard },
  { name: "Deployments", icon: Rocket },
  { name: "Servers", icon: Server },
  { name: "Containers", icon: Container },
  { name: "Monitoring", icon: Activity },
];

const deployments = [
  {
    name: "Frontend Application",
    branch: "main",
    status: "Success",
    time: "2 minutes ago",
    version: "v1.2.0",
  },
  {
    name: "Backend API",
    branch: "main",
    status: "Success",
    time: "15 minutes ago",
    version: "v1.1.4",
  },
  {
    name: "Database Service",
    branch: "develop",
    status: "Pending",
    time: "32 minutes ago",
    version: "v1.0.8",
  },
];

const containers = [
  { name: "devopsify-frontend", image: "react:latest", status: "Running", uptime: "12h 34m" },
  { name: "devopsify-backend", image: "node:18", status: "Running", uptime: "12h 30m" },
  { name: "devopsify-database", image: "mongo:latest", status: "Stopped", uptime: "—" },
];

function App() {
  const [activePage, setActivePage] = useState("Overview");
  const [menuOpen, setMenuOpen] = useState(false);
  const [notificationsOpen, setNotificationsOpen] = useState(false);
	
const [apiStatus, setApiStatus] = useState("Checking...");
const [apiMessage, setApiMessage] = useState("");

useEffect(() => {
  const checkBackend = async () => {
    try {
      const response = await fetch("http://localhost:5000/api/health");

      if (!response.ok) {
        throw new Error("Backend request failed");
      }

      const data = await response.json();
      setApiStatus("Online");
      setApiMessage(data.message);
    } catch (error) {
      setApiStatus("Offline");
      setApiMessage("Backend server is not responding");
    }
  };

  checkBackend();

  const interval = setInterval(checkBackend, 10000);
  return () => clearInterval(interval);
}, []);


  const stats = [
    { title: "Total Deployments", value: "128", change: "+12.5%", icon: Rocket },
    { title: "Active Servers", value: "08", change: "All healthy", icon: Server },
    { title: "Running Containers", value: "12", change: "2 stopped", icon: Container },
    { title: "Success Rate", value: "98.5%", change: "+2.4%", icon: Activity },
  ];

  return (
    <div className="app-shell">
      <aside className={`sidebar ${menuOpen ? "sidebar-open" : ""}`}>
        <div className="brand">
          <div className="brand-icon"><Cloud size={23} /></div>
          <div>
            <h2>DevOpsify</h2>
            <span>Deployment Platform</span>
          </div>
        </div>

        <div className="nav-label">WORKSPACE</div>

        <nav className="navigation">
          {navigation.map(({ name, icon: Icon }) => (
            <button
              key={name}
              className={`nav-item ${activePage === name ? "active" : ""}`}
              onClick={() => {
                setActivePage(name);
                setMenuOpen(false);
              }}
            >
              <Icon size={19} />
              <span>{name}</span>
              {name === "Deployments" && <span className="nav-count">3</span>}
            </button>
          ))}
        </nav>

        <div className="sidebar-bottom">
          <div className="nav-label">PREFERENCES</div>
          <button
            className={`nav-item ${activePage === "Settings" ? "active" : ""}`}
            onClick={() => setActivePage("Settings")}
          >
            <Settings size={19} />
            <span>Settings</span>
          </button>

          <div className="user-profile">
            <div className="avatar">S</div>
            <div>
              <strong>Sujal</strong>
              <span>Administrator</span>
            </div>
            <CircleDot size={14} className="online-dot" />
          </div>
        </div>
      </aside>

      <main className="main-content">
        <header className="topbar">
          <button className="icon-button mobile-menu" onClick={() => setMenuOpen(!menuOpen)}>
            <Menu size={21} />
          </button>

          <div className="breadcrumb">
            <span>Workspace</span>
            <span>/</span>
            <strong>{activePage}</strong>
          </div>

          <div className="top-actions">
            <div className="search-box">
              <Search size={17} />
              <input placeholder="Search anything..." />
              <kbd>⌘ K</kbd>
            </div>

            <div className="notification-wrapper">
              <button
                className="icon-button notification-button"
                onClick={() => setNotificationsOpen(!notificationsOpen)}
              >
                <Bell size={19} />
                <span className="notification-dot" />
              </button>

              {notificationsOpen && (
                <div className="notification-popover">
                  <strong>Notifications</strong>
                  <p>Frontend deployment completed successfully.</p>
                  <p>Database container is currently stopped.</p>
                </div>
              )}
            </div>

            <div className="top-avatar">S</div>
          </div>
        </header>

        <div className="dashboard-content">
          <section className="welcome-section">
            <div>
              <div className="eyebrow"><Zap size={14} /> DEVOPS WORKSPACE</div>
              <h1>{activePage === "Overview" ? "Welcome back, Sujal 👋" : activePage}</h1>
              <p>
                {activePage === "Overview"
                  ? "Here's what's happening with your infrastructure today."
                  : `Monitor and manage your ${activePage.toLowerCase()} workspace.`}
              </p>
            </div>
            <button className="primary-button" onClick={() => setActivePage("Deployments")}>
              <Rocket size={17} /> New Deployment
            </button>
          </section>

          <section className="stats-grid">
            {stats.map(({ title, value, change, icon: Icon }) => (
              <div className="stat-card" key={title}>
                <div className="stat-top">
                  <span>{title}</span>
                  <div className="stat-icon"><Icon size={19} /></div>
                </div>
                <h2>{value}</h2>
                <div className="stat-change">
                  <ArrowUpRight size={15} />
                  {change}
                  <span> this month</span>
                </div>
              </div>
            ))}
          </section>

          <section className="content-grid">
            <div className="panel deployment-panel">
              <div className="panel-header">
                <div>
                  <h3>Recent Deployments</h3>
                  <p>Latest application deployment activity</p>
                </div>
                <button className="text-button" onClick={() => setActivePage("Deployments")}>
                  View all <ArrowUpRight size={15} />
                </button>
              </div>

              <div className="table-scroll">
                <table>
                  <thead>
                    <tr>
                      <th>APPLICATION</th>
                      <th>VERSION</th>
                      <th>STATUS</th>
                      <th>TIME</th>
                    </tr>
                  </thead>
                  <tbody>
                    {deployments.map((item) => (
                      <tr key={item.name}>
                        <td>
                          <div className="app-name">
                            <div className="app-mini-icon"><GitBranch size={16} /></div>
                            <div>
                              <strong>{item.name}</strong>
                              <span>{item.branch} branch</span>
                            </div>
                          </div>
                        </td>
                        <td><span className="version-tag">{item.version}</span></td>
                        <td>
                          <span className={`status-pill ${item.status.toLowerCase()}`}>
                            {item.status === "Success" ? <CheckCircle2 size={13} /> : <Clock3 size={13} />}
                            {item.status}
                          </span>
                        </td>
                        <td className="time-cell">{item.time}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>

            <div className="panel health-panel">
              <div className="panel-header">
                <div>
                  <h3>Infrastructure Health</h3>
                  <p>Resource utilization</p>
                </div>
                <span className={`live-label ${apiStatus === "Online" ? "api-online" : "api-offline"}`}>
		  <span />
			  API {apiStatus}
		</span>
              </div>
		<p className="api-message">{apiMessage}</p>
              <div className="health-item">
                <div className="health-heading">
                  <span><Cpu size={17} /> CPU Usage</span>
                  <strong>42%</strong>
                </div>
                <div className="progress-track"><div className="progress-fill cpu-fill" /></div>
                <small>Normal utilization</small>
              </div>

              <div className="health-item">
                <div className="health-heading">
                  <span><MemoryStick size={17} /> Memory Usage</span>
                  <strong>68%</strong>
                </div>
                <div className="progress-track"><div className="progress-fill memory-fill" /></div>
                <small>Within acceptable range</small>
              </div>

              <div className="health-item">
                <div className="health-heading">
                  <span><HardDrive size={17} /> Disk Usage</span>
                  <strong>35%</strong>
                </div>
                <div className="progress-track"><div className="progress-fill disk-fill" /></div>
                <small>Plenty of storage available</small>
              </div>
            </div>
          </section>

          <section className="panel containers-panel">
            <div className="panel-header">
              <div>
                <h3>Container Overview</h3>
                <p>Docker container status overview</p>
              </div>
              <button className="text-button" onClick={() => setActivePage("Containers")}>
                Manage containers <ArrowUpRight size={15} />
              </button>
            </div>

            <div className="container-grid">
              {containers.map((container) => (
                <div className="container-card" key={container.name}>
                  <div className="container-top">
                    <div className="container-icon"><Container size={20} /></div>
                    <span className={`status-pill ${container.status.toLowerCase()}`}>
                      <span className="status-indicator" />
                      {container.status}
                    </span>
                  </div>
                  <h4>{container.name}</h4>
                  <p>{container.image}</p>
                  <div className="container-footer">
                    <span>Uptime</span>
                    <strong>{container.uptime}</strong>
                  </div>
                </div>
              ))}
            </div>
          </section>

          <footer className="footer">
            <span>© 2026 DevOpsify. Built with React.</span>
            <span><span className="footer-dot" /> All systems operational (demo data)</span>
          </footer>
        </div>
      </main>
    </div>
  );
}

export default App;
