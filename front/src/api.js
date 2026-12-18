import axios from "axios";

const api = axios.create({
  baseURL: 'http://127.0.0.1:8000',
});

const getEcv = async () => {
    const response = await api.get('/ecv');
    return response.data;
}

const postEcv = async (data) => {
    const response = await api.post('/ecv', data);
    return response.data;
}

const putEcv = async (id, data) => {
    const response = await api.put(`/ecv/${id}`, data);
    return response.data;
}

const deleteEcv = async (id) => {
    const response = await api.delete(`/ecv/${id}`);
    return response.data;
}

const getClients = async () => {
    const response = await api.get('/clients');
    return response.data;
}

const postClients = async (data) => {
    const response = await api.post('/clients', data);
    return response.data;
}

const putClient = async (id, data) => {
    const response = await api.put(`/clients/${id}`, data);
    return response.data;
}
const deleteClient = async (id) => {
    const response = await api.delete(`/clients/${id}`);
    return response.data;
}

const login = async (data, setText, colorText) => {
    try {
        const response = await api.post('/password', data);
        localStorage.setItem('password', data.password);
        setText('Успешный вход');
        colorText('green');
        return response.data;
    } catch (error) {
        const status = error.response ? error.response.status : null;
        colorText('red');
        if (status === 401) {
            setText('Неверный пароль');
        } else {
            setText('Ошибка при отправке данных. Попробуйте позже.');

        }
    }
}

const checkLogin = async () => {
    const password = localStorage.getItem('password');
    if (!password) {
        return false;
    }
    try {
        const response = await api.post('/password', { password });
        return response.status === 200;
    } catch (error) {
        return false;
    }
}

export { getEcv, postEcv, putEcv, deleteEcv, login, checkLogin, getClients, postClients, deleteClient, putClient };