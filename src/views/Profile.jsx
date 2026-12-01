import {useUserContext} from '../hooks/contextHooks';

const Profile = () => {
  const {user, handleLogout} = useUserContext();

  return (
    <section className="mx-auto w-full max-w-2xl rounded-2xl border border-[color:var(--border)] bg-[var(--bg)] p-6 text-left shadow-[var(--shadow)] sm:p-8">
      <h2 className="mb-6 text-2xl font-semibold text-[color:var(--text-h)]">
        {user.username}
      </h2>
      <ul className="mb-6 list-none divide-y divide-[color:var(--border)] rounded-xl border border-[color:var(--border)] p-0 *:px-4 *:py-3">
        <li>
          <span className="font-semibold text-[color:var(--text-h)]">
            Registered:
          </span>{' '}
          {user.created_at}
        </li>
        <li>
          <span className="font-semibold text-[color:var(--text-h)]">
            Email:
          </span>{' '}
          {user.email}
        </li>
        <li>
          <span className="font-semibold text-[color:var(--text-h)]">
            User level:
          </span>{' '}
          {user.level_name}
        </li>
      </ul>
      <button
        className="rounded-lg bg-[var(--accent)] px-4 py-2 font-semibold text-white transition hover:brightness-110 focus-visible:outline-3 focus-visible:outline-offset-3 focus-visible:outline-[color:var(--accent)]"
        onClick={() => {
          handleLogout();
        }}
      >
        Logout
      </button>
    </section>
  );
};

export default Profile;
