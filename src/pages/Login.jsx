
import { useState } from 'react';
import { useNavigate } from 'react-router-dom';

function Login() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const navigate = useNavigate();

  function handleLogin(e) {
    e.preventDefault();

    if (email === 'admin@gmail.com' && password === '123456') {
      localStorage.setItem('token', 'mock-user-token');
      localStorage.setItem('user', email);
      navigate('/products');
    } else {
      setError('Invalid email or password.');
    }
  }

  return (
    <div className="auth-box">
      <h1>Login</h1>
      <p>Sign in to your account</p>

      <form onSubmit={handleLogin}>
        <input
          type="email"
          placeholder="Email address"
          value={email}
          onChange={e => setEmail(e.target.value)}
          required
        />

        <input
          type="password"
          placeholder="Password"
          value={password}
          onChange={e => setPassword(e.target.value)}
          required
        />

        {error && <p className="error">{error}</p>}

        <button type="submit">Login</button>
      </form>

      <p className="hint">
        Demo: admin@gmail.com / 123456
      </p>
    </div>
  );
}

export default Login;
