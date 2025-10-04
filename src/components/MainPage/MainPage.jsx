import './MainPage.css';
import Header from '../Header/Header';
import NewsList from '../NewsList/NewsList';

function MainPage(props) {

    return (
        <div className="main-page">
            <Header {...props} />
            {props.news && <NewsList news={props.news} />}
        </div>
    )
}
export default MainPage;