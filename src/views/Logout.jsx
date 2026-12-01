import {useUserContext} from '../hooks/contextHooks';

const Logout = () => {
  const {handleLogout} = useUserContext();

  return (
    <section className="mx-auto w-full max-w-md rounded-2xl border border-[color:var(--border)] bg-[var(--bg)] p-6 text-center shadow-[var(--shadow)] sm:p-8">
      <h2 className="mb-3 text-2xl font-semibold tracking-normal text-[color:var(--text-h)]">
        Log out?
      </h2>
      <button
        className="inline-flex w-full items-center justify-center rounded-lg bg-[var(--accent)] px-4 py-2.5 font-semibold text-white transition hover:brightness-110 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[color:var(--accent)]"
        type="button"
        onClick={handleLogout}
      >
        Log out
      </button>
    </section>
  );
};

export default Logout;
