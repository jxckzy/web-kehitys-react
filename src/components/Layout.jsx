import {Link, Outlet} from 'react-router';
import {useUserContext} from '../hooks/contextHooks';
import {useEffect, useRef} from 'react';

const Layout = () => {
  const {user, isLoading, handleAutoLogin} = useUserContext();
  const autoLoginStarted = useRef(false);

  useEffect(() => {
    if (autoLoginStarted.current) {
      return;
    }
    autoLoginStarted.current = true;
    void handleAutoLogin();
  }, [handleAutoLogin]);

  const sitename = 'My App';

  return (
    <>
      <header>
        <h1 className="text-2xl text-red-600">{sitename}</h1>
        <p className="subtitle">Tässä on yksinkertainen sovellukseni.</p>
        <nav>
          <div className="mb-3">Hei {user?.username ?? 'vierailija'}!</div>
          <ul className="m-0 mb-6 flex list-none justify-center gap-3 p-0 max-[480px]:flex-wrap *:list-none">
            <li>
              <Link
                className="block rounded-full border border-[color:var(--accent-border)] bg-[var(--bg)] px-5 py-2.5 font-semibold text-[color:var(--text-h)] no-underline shadow-[var(--shadow)] transition duration-150 ease-in-out hover:-translate-y-0.5 hover:border-[color:var(--accent)] hover:bg-[var(--accent-bg)] focus-visible:outline-3 focus-visible:outline-offset-3 focus-visible:outline-[color:var(--accent)]"
                to="/"
              >
                Home
              </Link>
            </li>
            <li>
              <Link
                className="block rounded-full border border-[color:var(--accent-border)] bg-[var(--bg)] px-5 py-2.5 font-semibold text-[color:var(--text-h)] no-underline shadow-[var(--shadow)] transition duration-150 ease-in-out hover:-translate-y-0.5 hover:border-[color:var(--accent)] hover:bg-[var(--accent-bg)] focus-visible:outline-3 focus-visible:outline-offset-3 focus-visible:outline-[color:var(--accent)]"
                to="/demo"
              >
                Demo
              </Link>
            </li>
            {!isLoading && user ? (
              <>
                <li>
                  <Link
                    className="block rounded-full border border-[color:var(--accent-border)] bg-[var(--bg)] px-5 py-2.5 font-semibold text-[color:var(--text-h)] no-underline shadow-[var(--shadow)] transition duration-150 ease-in-out hover:-translate-y-0.5 hover:border-[color:var(--accent)] hover:bg-[var(--accent-bg)] focus-visible:outline-3 focus-visible:outline-offset-3 focus-visible:outline-[color:var(--accent)]"
                    to="/profile"
                  >
                    Profile
                  </Link>
                </li>
                <li>
                  <Link
                    className="block rounded-full border border-[color:var(--accent-border)] bg-[var(--bg)] px-5 py-2.5 font-semibold text-[color:var(--text-h)] no-underline shadow-[var(--shadow)] transition duration-150 ease-in-out hover:-translate-y-0.5 hover:border-[color:var(--accent)] hover:bg-[var(--accent-bg)] focus-visible:outline-3 focus-visible:outline-offset-3 focus-visible:outline-[color:var(--accent)]"
                    to="/upload"
                  >
                    Upload
                  </Link>
                </li>
                <li>
                  <Link
                    className="block rounded-full border border-[color:var(--accent-border)] bg-[var(--bg)] px-5 py-2.5 font-semibold text-[color:var(--text-h)] no-underline shadow-[var(--shadow)] transition duration-150 ease-in-out hover:-translate-y-0.5 hover:border-[color:var(--accent)] hover:bg-[var(--accent-bg)] focus-visible:outline-3 focus-visible:outline-offset-3 focus-visible:outline-[color:var(--accent)]"
                    to="/logout"
                  >
                    Logout
                  </Link>
                </li>
              </>
            ) : !isLoading ? (
              <li>
                <Link
                  className="block rounded-full border border-[color:var(--accent-border)] bg-[var(--bg)] px-5 py-2.5 font-semibold text-[color:var(--text-h)] no-underline shadow-[var(--shadow)] transition duration-150 ease-in-out hover:-translate-y-0.5 hover:border-[color:var(--accent)] hover:bg-[var(--accent-bg)] focus-visible:outline-3 focus-visible:outline-offset-3 focus-visible:outline-[color:var(--accent)]"
                  to="/login"
                >
                  Login
                </Link>
              </li>
            ) : null}
          </ul>
        </nav>
      </header>
      <main>
        <Outlet />
      </main>
      <footer>
        <p>&copy; Illia 2026</p>
      </footer>
    </>
  );
};

export default Layout;
