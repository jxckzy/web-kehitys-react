import {useUser} from '../hooks/apiHooks';
import useForm from '../hooks/formHooks';

const RegisterForm = ({setDisplayLogin}) => {
  const {postRegistration} = useUser();

  const initValues = {
    username: '',
    email: '',
    password: '',
  };

  const doRegister = async (formData) => {
    console.log('HOOKIN palauttama formdata', formData);
    try {
      const result = await postRegistration(formData);
      console.log('registration result', result);
      alert('Registration successful, ' + result.message);
      setDisplayLogin(true);
    } catch (error) {
      console.log('Error', error);
      alert('Registration failed: ' + error.message);
    }
  };

  const {handleInputChange, handleSubmit} = useForm(doRegister, initValues);

  return (
    <div>
      <h2 className="mb-6 text-2xl font-semibold tracking-normal text-[color:var(--text-h)]">
        Create your account
      </h2>
      <form className="space-y-4" onSubmit={handleSubmit}>
        <div className="space-y-1.5">
          <label
            className="block text-sm font-medium text-[color:var(--text-h)]"
            htmlFor="reguser"
          >
            Username
          </label>
          <input
            className="w-full rounded-lg border border-[color:var(--border)] bg-[var(--bg)] px-3 py-2.5 text-[color:var(--text-h)] outline-none transition placeholder:text-[color:var(--text)] focus:border-[color:var(--accent)] focus:ring-2 focus:ring-[var(--accent-bg)]"
            name="username"
            type="text"
            id="reguser"
            onChange={handleInputChange}
            autoComplete="username"
          />
        </div>
        <div className="space-y-1.5">
          <label
            className="block text-sm font-medium text-[color:var(--text-h)]"
            htmlFor="email"
          >
            Email
          </label>
          <input
            className="w-full rounded-lg border border-[color:var(--border)] bg-[var(--bg)] px-3 py-2.5 text-[color:var(--text-h)] outline-none transition placeholder:text-[color:var(--text)] focus:border-[color:var(--accent)] focus:ring-2 focus:ring-[var(--accent-bg)]"
            name="email"
            type="email"
            id="email"
            onChange={handleInputChange}
            autoComplete="email"
          />
        </div>
        <div className="space-y-1.5">
          <label
            className="block text-sm font-medium text-[color:var(--text-h)]"
            htmlFor="regpassword"
          >
            Password
          </label>
          <input
            className="w-full rounded-lg border border-[color:var(--border)] bg-[var(--bg)] px-3 py-2.5 text-[color:var(--text-h)] outline-none transition placeholder:text-[color:var(--text)] focus:border-[color:var(--accent)] focus:ring-2 focus:ring-[var(--accent-bg)]"
            name="password"
            type="password"
            id="regpassword"
            onChange={handleInputChange}
            autoComplete="password"
          />
        </div>
        <button
          className="inline-flex w-full items-center justify-center rounded-lg bg-[var(--accent)] px-4 py-2.5 font-semibold text-white transition hover:brightness-110 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[color:var(--accent)]"
          type="submit"
        >
          Create account
        </button>
      </form>
    </div>
  );
};

export default RegisterForm;
