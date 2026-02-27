export function Layout({ children, navActive }) {
  return (
    <div className="app-layout">
      <header className="app-header">
        <div className="app-header__inner">
          <h1 className="app-header__title">HRMS Lite</h1>
          <nav className="app-nav">
            <a
              href="#dashboard"
              className={`app-nav__link ${navActive === 'dashboard' ? 'app-nav__link--active' : ''}`}
              onClick={(e) => {
                e.preventDefault();
                window.dispatchEvent(new CustomEvent('hrms-nav', { detail: 'dashboard' }));
              }}
            >
              Dashboard
            </a>
            <a
              href="#employees"
              className={`app-nav__link ${navActive === 'employees' ? 'app-nav__link--active' : ''}`}
              onClick={(e) => {
                e.preventDefault();
                window.dispatchEvent(new CustomEvent('hrms-nav', { detail: 'employees' }));
              }}
            >
              Employees
            </a>
            <a
              href="#attendance"
              className={`app-nav__link ${navActive === 'attendance' ? 'app-nav__link--active' : ''}`}
              onClick={(e) => {
                e.preventDefault();
                window.dispatchEvent(new CustomEvent('hrms-nav', { detail: 'attendance' }));
              }}
            >
              Attendance
            </a>
          </nav>
        </div>
      </header>
      <main className="app-main">{children}</main>
    </div>
  );
}
