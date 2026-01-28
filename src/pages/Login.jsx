import { useState } from 'react';

export default function Login() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [role, setRole] = useState('user');
  const [message, setMessage] = useState('');
  const [user, setUser] = useState(null);

  const initUsers = () => {
    if (!localStorage.getItem('users')) {
      localStorage.setItem('users', JSON.stringify([
        { id: 1, email: 'user@test.com', password: 'user123', role: 'user', name: 'John User' },
        { id: 2, email: 'admin@test.com', password: 'admin123', role: 'admin', name: 'Admin User' }
      ]));
    }
    return JSON.parse(localStorage.getItem('users'));
  };

  const showMsg = msg => {
    setMessage(msg);
    setTimeout(() => setMessage(''), 3000);
  };

  const handleLogin = e => {
    e.preventDefault();
    if (!email || !password) return showMsg('Please enter email and password');

    const u = initUsers().find(
      x => x.email === email && x.password === password && x.role === role
    );

    u ? (setUser(u), showMsg(`Welcome ${u.name}! Logged in as ${role}`))
      : showMsg('Invalid email, password, or role');

    setEmail(''); setPassword('');
  };

  const handleRegister = e => {
    e.preventDefault();
    if (!email || !password) return showMsg('Please enter email and password');

    const users = initUsers();
    if (users.some(u => u.email === email)) return showMsg('Email already registered');

    users.push({ id: users.length + 1, email, password, role, name: email.split('@')[0] });
    localStorage.setItem('users', JSON.stringify(users));
    showMsg(`Account created successfully as ${role}!`);
    setEmail(''); setPassword('');
  };

  const styles = {
    box: { maxWidth: 400, margin: '50px auto', padding: 30, border: '1px solid #ddd', borderRadius: 8 },
    input: { padding: 10, border: '1px solid #ccc', borderRadius: 4 },
    btn: c => ({ padding: 10, background: c, color: '#fff', border: 0, borderRadius: 4, cursor: 'pointer' }),
    msg: err => ({ padding: 10, marginBottom: 10, borderRadius: 4, background: err ? '#f8d7da' : '#d4edda' })
  };

  if (user)
    return (
      <div style={styles.box}>
        <h3>{user.name}</h3>
        <p>{user.email}</p>
        <p><b>{user.role.toUpperCase()}</b></p>
        {message && <div style={styles.msg(false)}>{message}</div>}
        <button style={styles.btn('#f44336')} onClick={() => setUser(null)}>Logout</button>
      </div>
    );

  return (
    <div style={styles.box}>
      <h2>Sports Booking Login</h2>

      {message && <div style={styles.msg(message.includes('Invalid'))}>{message}</div>}

      <form style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
        <input style={styles.input} placeholder="Email" value={email} onChange={e => setEmail(e.target.value)} />
        <input style={styles.input} type="password" placeholder="Password" value={password} onChange={e => setPassword(e.target.value)} />
        <select style={styles.input} value={role} onChange={e => setRole(e.target.value)}>
          <option value="user">User</option>
          <option value="admin">Admin</option>
        </select>

        <button style={styles.btn('#4CAF50')} onClick={handleLogin}>Login</button>
        <button style={styles.btn('#2196F3')} onClick={handleRegister}>Register</button>
      </form>

      <p style={{ fontSize: 12, marginTop: 15 }}>
        <b>Demo:</b><br />
        user@test.com / user123<br />
        admin@test.com / admin123
      </p>
    </div>
  );
}
