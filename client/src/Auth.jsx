import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import user_icon from '../assets/person.png';
import email_icon from '../assets/email.png';
import password_icon from '../assets/password.png';
import axios from 'axios';

const Auth = () => {
  const [username, setUsername] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [isLogin, setIsLogin] = useState(false);
  const navigate = useNavigate();

  const handleSubmit =  async (e) => {
    e.preventDefault();
    if(isLogin)
    {
      try {
        const res = await axios.post('http://localhost:4000/login', { email, password });
        if(res.data.token)
        {
          localStorage.setItem("jwt", res.data.token);
          navigate("/todo");
        }
        else
        {
          alert("Invalid email or password");
        }
      } catch(err) {
        alert("Error during login");
      }
    } 
    else
    {
      try {
        const checkRes = await axios.post('http://localhost:4000/check-email', { email });
        if(checkRes.data.exists)
        {
          alert("Email already exists");
          return;
        }
        const res = await axios.post('http://localhost:4000/signup', { username, email, password });
        if(res.data.success)
        {
          alert('Signup successful!');
          setIsLogin(true);
        }
        else
        {
          alert('Signup failed');
        }
      }
      catch(err)
      {
        alert('Signup failed');
      }
    }
  };

  return (
    <div className='auth-container'>
      <div className='auth-header'>
        <div className='auth-text'>{isLogin ? 'Login' : 'Sign Up'}</div>
        <div className='auth-underline'></div>
      </div>
      <form onSubmit={handleSubmit} className='auth-form'>
        {!isLogin && (
          <div className='auth-input'>
            <img src={user_icon} alt="" />
            <input
              type="text"
              placeholder='UserName...'
              required
              value={username}
              onChange={e => setUsername(e.target.value)}
            />
          </div>
        )}
        <div className='auth-input'>
          <img src={email_icon} alt="" />
          <input
            type="email"
            placeholder='Email...'
            required
            value={email}
            onChange={e => setEmail(e.target.value)}
          />
        </div>
        <div className='auth-input'>
          <img src={password_icon} alt="" />
          <input
            type="password"
            placeholder='Password...'
            required
            value={password}
            onChange={e => setPassword(e.target.value)}
          />
        </div>
        <div className='auth-forgot'>Lost password <span>Click Here!</span></div>
        <div className='auth-submit-container'>
          <button type='submit' className='auth-submit'>
            {isLogin ? 'Login' : 'Sign Up'}
          </button>
          <button type='button' className='login' onClick={() => setIsLogin(!isLogin)}>
            {isLogin ? 'Sign Up' : 'Login'}
          </button>
        </div>
      </form>
    </div>
  )
}

export default Auth;