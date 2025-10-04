import './NewsItem.css';
import { useParams, Navigate } from 'react-router-dom';

function NewsItem({ data, news }) {
    const { id } = useParams();

    if (!news && !data) {
        return <p className="loading">Загрузка новости...</p>;
    }

    let currentData = data || news.find(item => String(item.id) === String(id));

    if (!currentData) {
        return <Navigate to="/notfound" replace />;
    }

    const { title, content, image } = currentData;

    return (
        <div className="news-item">
            <img src={image} alt="image" className="news-image" />
            <p className="news-title">{title}</p>
            <p className="news-content">{content}</p>
        </div>
    )
}

export default NewsItem;