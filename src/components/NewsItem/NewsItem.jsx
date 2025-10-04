import './NewsItem.css';
import { useParams } from 'react-router-dom';

function NewsItem({ data, news }) {
    const { id } = useParams();

    let currentData;

    if (data) {
        currentData = data;
    }

    if (news && Array.isArray(news)) {
        currentData = news.find(item => item.id === id);
    }

    if (!currentData) {
        return <p className="loading">Загрузка новости...</p>;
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