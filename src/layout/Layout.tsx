import { NavLink, Outlet } from 'react-router-dom';
import styles from './Layout.module.css';

const LINKS = [
  { to: '/', label: 'Компоненты', end: true },
  { to: '/posts', label: 'Список' },
  { to: '/map', label: 'Карта' },
];

export function Layout() {
  return (
    <>
      <header className={styles.header}>
        <div className={styles.inner}>
          <strong className={styles.brand}>UI Kit</strong>
          <nav className={styles.nav} aria-label="Основная навигация">
            {LINKS.map((link) => (
              <NavLink
                key={link.to}
                to={link.to}
                end={link.end}
                className={({ isActive }) =>
                  [styles.link, isActive && styles.active].filter(Boolean).join(' ')
                }
              >
                {link.label}
              </NavLink>
            ))}
          </nav>
        </div>
      </header>
      <main className={styles.main}>
        <Outlet />
      </main>
    </>
  );
}
