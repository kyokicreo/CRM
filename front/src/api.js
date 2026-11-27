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

export { getEcv, postEcv };