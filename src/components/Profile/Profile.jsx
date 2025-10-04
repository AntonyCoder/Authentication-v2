import './Profile.css';
import { useNavigate } from 'react-router-dom'

function Profile({ profile, onLogout }) {

    const navigate = useNavigate();

    async function handleLogout(e) {
        e.preventDefault();
        await onLogout();
        navigate('/');
    }

    return (
        <div className="profile">
            <div className="greeting">Hello, {profile.name}</div>
            <img src={profile.avatar} alt="avatar" className="profile-avatar" />
            <button className="logout-btn" onClick={handleLogout}>Logout</button>
        </div>
    )
}

export default Profile;