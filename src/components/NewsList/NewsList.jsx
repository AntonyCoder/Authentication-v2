import NewsItem from '../NewsItem/NewsItem';
import './NewsList.css';
import { Link } from 'react-router-dom'

function NewsList({ news }) {

    return (
        <div className="news-list">
            {news.map(item => (
                <Link to={`/news/${item.id}`} key={item.id} className="news-item-link">
                    <NewsItem data={item} />
                </Link>
            ))}

        </div>
    )
}

export default NewsList;