import useForm from '../hooks/formHooks';
import {useUserContext} from '../hooks/contextHooks';

const LoginForm = () => {
  const {handleLogin} = useUserContext();

  const initValues = {
    username: '',
    password: '',
  };

  const doLogin = async (formData) => {
    try {
      handleLogin(formData);
    } catch (error) {
      console.log('Error', error);
    }
  };

  const {handleInputChange, handleSubmit} = useForm(doLogin, initValues);

  return (
    <div>
      <h2 className="mb-6 text-2xl font-semibold tracking-normal text-[color:var(--text-h)]">
        Login
      </h2>
      <form className="space-y-4" onSubmit={handleSubmit}>
        <div className="space-y-1.5">
          <label
            className="block text-sm font-medium text-[color:var(--text-h)]"
            htmlFor="loginuser"
          >
            Username
          </label>
          <input
            className="w-full rounded-lg border border-[color:var(--border)] bg-[var(--bg)] px-3 py-2.5 text-[color:var(--text-h)] outline-none transition placeholder:text-[color:var(--text)] focus:border-[color:var(--accent)] focus:ring-2 focus:ring-[var(--accent-bg)]"
            name="username"
            type="text"
            id="loginuser"
            onChange={handleInputChange}
            autoComplete="username"
          />
        </div>
        <div className="space-y-1.5">
          <label
            className="block text-sm font-medium text-[color:var(--text-h)]"
            htmlFor="loginpassword"
          >
            Password
          </label>
          <input
            className="w-full rounded-lg border border-[color:var(--border)] bg-[var(--bg)] px-3 py-2.5 text-[color:var(--text-h)] outline-none transition placeholder:text-[color:var(--text)] focus:border-[color:var(--accent)] focus:ring-2 focus:ring-[var(--accent-bg)]"
            name="password"
            type="password"
            id="loginpassword"
            onChange={handleInputChange}
            autoComplete="current-password"
          />
        </div>
        <button
          className="inline-flex w-full items-center justify-center rounded-lg bg-[var(--accent)] px-4 py-2.5 font-semibold text-white transition hover:brightness-110 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[color:var(--accent)]"
          type="submit"
        >
          Login
        </button>
      </form>
    </div>
  );
};

export default LoginForm;
