import { Link } from 'react-router-dom';
import Header from '../Header/Header';
import './NotFoundPage.css';

function NotFoundPage(props) {
    return (
        <>
            <Header {...props}/>
            <div className="notfound-container">
                <h1 className="notfound-title">404</h1>
                <p className="notfound-text">Страница не найдена</p>
                <Link to="/news" className="notfound-link">Вернуться на главную</Link>
            </div>
        </>
    );
}

export default NotFoundPage;