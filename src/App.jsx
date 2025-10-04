import './App.css';
import WelcomePage from './components/WelcomePage/WelcomePage';
import { pushData, getNews, getProfile } from './api';
import { useEffect, useState } from 'react';
import { Routes, Route } from 'react-router-dom';
import MainPage from './components/MainPage/MainPage';
import NewsItem from './components/NewsItem/NewsItem';
import NotFoundPage from './components/NotFoundPage/NotFoundPage';
import { Navigate } from 'react-router-dom';

function App() {
    const [auth, setAuth] = useState(false);
    const [profile, setProfile] = useState(null);
    const [loadingProfile, setLoadingProfile] = useState(false);
    const [news, setNews] = useState(null);
    const [isInitialized, setIsInitialized] = useState(false);

    //Отрисовка при перезагрузке страницы
    useEffect(() => {
        const data = localStorage.getItem('user');
        if (data) {
            const { token, profile: storedProfile } = JSON.parse(data);

            setAuth(true);
            setLoadingProfile(true);

            async function fetchData() {
                const news = await getNews(token);
                setNews(news);
                console.log("Новости загружены:", news);
                setProfile(storedProfile);
                setLoadingProfile(false);
            }

            fetchData();
        }
        setIsInitialized(true);
    }, [])

    //Обработка отправки формы авторизации
    async function handleSubmit(e) {
        e.preventDefault();
        const form = e.target;
        const formData = new FormData(form);
        const data = Object.fromEntries(formData);
        form.reset();

        const token = await pushData(data);
        if (token) {
            setAuth(true);
            setLoadingProfile(true);

            const profileData = await getProfile(token);
            const news = await getNews(token);

            saveData(token, profileData);

            setNews(news);
            setProfile(profileData);
            setLoadingProfile(false);
        }
    }

    //Сохранение данных в localStorage
    function saveData(token, profile) {
        localStorage.setItem('user', JSON.stringify({ token, profile }))
    }

    //Обработка разлогинивания пользователя
    function handleLogout() {
        setAuth(false);
        setProfile(null);
        localStorage.removeItem('user');
    }

    //Общие пропсы
    const commonProps = {
        onSubmit: handleSubmit,
        auth,
        profile,
        loadingProfile,
        onLogout: handleLogout,
    }

    // Показываем загрузку пока не инициализировались
    if (!isInitialized) {
        return <div className="app">Загрузка...</div>;
    }

    return (
        <div className="app">
            <Routes>
                <Route path='/' element={<WelcomePage {...commonProps} />} />
                <Route path='/news' element={
                    auth
                        ? <MainPage news={news} {...commonProps} />
                        : <Navigate to="/" replace />
                } />
                <Route path='/news/:id' element={
                    auth
                        ? <NewsItem news={news} />
                        : <Navigate to="/" replace />
                } />
                <Route path='/notfound' element={<NotFoundPage {...commonProps} />} />
                <Route path='*' element={<NotFoundPage {...commonProps} />} />
            </Routes>

        </div>
    )
}

export default App;