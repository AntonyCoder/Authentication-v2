import './AuthForm.css';
import { useNavigate } from 'react-router-dom'

function AuthForm({ onSubmit }) {

    const navigate = useNavigate();

    async function handleSubmit(e) {
        e.preventDefault();
        await onSubmit(e);
        navigate('/news');
    }

    return (
        <form className="auth-form" onSubmit={handleSubmit}>
            <input
                type="text"
                className="username input"
                placeholder="Username"
                name='login'
                required />
            <input
                type="password"
                className="password input"
                placeholder="Password"
                name='password'
                required />
            <button className="login-btn">Login</button>
        </form>
    )
}

export default AuthForm;