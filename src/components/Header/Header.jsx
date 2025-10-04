import './Header.css';
import AuthForm from '../AuthForm/AuthForm';
import Profile from '../Profile/Profile';

function Header(props) {

    const{auth, onSubmit, profile, loadingProfile, onLogout} = props;

    return (
        <header className="header">
            <h2 className="header-title">Neto Social</h2>

            {!auth && <AuthForm onSubmit={onSubmit} />}

            {auth && !loadingProfile && profile && <Profile profile={profile} onLogout={onLogout} />}
        </header>
    )
}

export default Header