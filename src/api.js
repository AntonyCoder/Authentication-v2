const url = import.meta.env.VITE_API_URL;

//Разлогирование пользователя
function handleUnauthorized(){
    localStorage.removeItem('user');
    window.location.reload();
}

//Отправка данных при авторизации
async function pushData(data) {

    try {
        const response = await fetch(`${url}/auth`, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify(data),
        })

        const { token } = await response.json();
        return token;

    } catch (error) {
        console.error(error);
    }
}

//Получение данных профиля
async function getProfile(token) {
    try {
        const response = await fetch(`${url}/private/me`, {
            headers: {
                'Authorization': `Bearer ${token}`,
                'Content-Type': 'application/json',
            }
        });

        if (response.status === 401) {
            handleUnauthorized();
            return null;
        }

        const profile = await response.json();
        return profile

    } catch (error) {
        console.error(error);
        return null;
    }

}

//Получение новостей
async function getNews(token) {
    try {
        const response = await fetch(`${url}/private/news`, {
            headers: {
                'Authorization': `Bearer ${token}`,
                'Content-Type': 'application/json',
            }
        });

        if (response.status === 401) {
            handleUnauthorized();
            return null;
        }

        const news = await response.json();
        return news;

    } catch (error) {
        console.error(error);
        return null;
    }
}

export { pushData, getNews, getProfile };