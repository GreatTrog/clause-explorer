import React from 'react';
import { AppMode } from '../types';

const modeLinks = [
  [AppMode.LEARN, 'Learn'],
  [AppMode.PRACTICE, 'Practice'],
  [AppMode.MASTERY, 'Mastery'],
  [AppMode.TEST_ME, 'Test Me'],
] as const;

interface LayoutProps {
  children: React.ReactNode;
  currentMode: AppMode;
  onNavigate: (mode: AppMode) => void;
}

export const Layout: React.FC<LayoutProps> = ({ children, currentMode, onNavigate }) => {
  return (
    <div className="layout-container">
      <header className="app-header">
        <button
          type="button"
          className="home-button"
          onClick={() => onNavigate(AppMode.LEARN)}
          aria-label="Grammar Explorer main menu"
        >
          <span aria-hidden="true">🦉</span> Grammar Explorer
        </button>

        <nav className="mode-nav" aria-label="Learning modes">
          {modeLinks.map(([mode, label]) => (
            <button type="button" key={mode} aria-current={mode === currentMode ? 'true' : undefined}
              onClick={() => onNavigate(mode)}>{label}</button>
          ))}
        </nav>
      </header>

      <main className="app-main">
        {children}
      </main>

      <style>{`
        .layout-container {
          display: flex;
          flex-direction: column;
          min-height: 100vh;
        }

        .app-header {
          position: sticky;
          top: 0;
          z-index: 110;
          background: var(--color-surface);
          padding: .5rem clamp(.75rem, 3vw, 2rem);
          display: flex;
          flex-wrap: wrap;
          gap: .35rem 1rem;
          align-items: center;
          justify-content: space-between;
          box-shadow: var(--shadow-sm);
        }

        .home-button {
          background: none;
          font-weight: bold;
          font-size: 1.25rem;
          color: var(--color-primary);
          display: flex;
          align-items: center;
          gap: 0.5rem;
          min-height: 3rem;
          padding: .35rem .5rem;
          border-radius: var(--radius-sm);
        }

        .mode-nav {
          display: flex;
          flex-wrap: wrap;
          gap: .25rem;
        }

        .mode-nav button {
          min-height: 3rem;
          padding: .45rem clamp(.45rem, 1.5vw, 1rem);
          border-radius: var(--radius-sm);
          background: transparent;
          color: var(--color-text-main);
          font-size: 1rem;
          font-weight: 700;
        }

        .home-button:hover, .mode-nav button:hover {
          background: var(--color-background);
        }

        .mode-nav button[aria-current] {
          background: var(--color-primary);
          color: white;
        }

        .app-main {
          flex: 1;
          padding: clamp(.75rem, 3vw, 2rem);
          max-width: 1200px;
          margin: 0 auto;
          width: 100%;
          box-sizing: border-box;
        }
      `}</style>
    </div>
  );
};
