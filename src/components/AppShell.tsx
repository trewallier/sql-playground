import { NavLink, Outlet } from 'react-router-dom'

export function AppShell() {
  return (
    <div className="app-shell">
      <header className="topbar">
        <NavLink to="/" className="brand">
          SQL Playground
        </NavLink>
        <nav className="topnav" aria-label="Primary">
          <NavLink to="/lessons" end={false}>
            Lessons
          </NavLink>
          <NavLink to="/playground">Playground</NavLink>
        </nav>
      </header>
      <main className="app-main">
        <Outlet />
      </main>
    </div>
  )
}
