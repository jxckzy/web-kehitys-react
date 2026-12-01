import LoginForm from '../components/LoginForm';
import RegisterForm from '../components/RegisterForm';
import {useState} from 'react';

const Login = () => {
  const [displayLogin, setDisplayLogin] = useState(true);
  return (
    <section className="mx-auto w-full max-w-md rounded-2xl border border-[color:var(--border)] bg-[var(--bg)] p-6 text-left shadow-[var(--shadow)] sm:p-8">
      {displayLogin ? (
        <LoginForm />
      ) : (
        <RegisterForm setDisplayLogin={setDisplayLogin} />
      )}
      <div className="mt-6 border-t border-[color:var(--border)] pt-5">
        <p className="mb-3 text-center text-sm text-[color:var(--text)]">
          {displayLogin
            ? 'Not registered yet?'
            : 'I have an account already!'}
        </p>
        <button
          className="inline-flex w-full items-center justify-center rounded-lg border border-[color:var(--accent-border)] bg-[var(--bg)] px-4 py-2.5 font-semibold text-[color:var(--text-h)] transition hover:bg-[var(--accent-bg)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[color:var(--accent)]"
          type="button"
          onClick={() => setDisplayLogin(!displayLogin)}
        >
          {displayLogin ? 'Create an account' : 'Back to login'}
        </button>
      </div>
    </section>
  );
};

export default Login;
