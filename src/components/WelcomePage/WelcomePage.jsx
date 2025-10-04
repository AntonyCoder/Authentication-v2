import Header from '../Header/Header';
import './WelcomePage.css';

function WelcomePage(props) {

    return (
        <div className="welcome-page">
            <Header {...props} />
            <div className="banner">
                <h1 className="banner-title">Neto Social</h1>
                <p className="banner-subtitle">Facebook and VK killer</p>
            </div>
        </div>
    )
}

export default WelcomePage