import axios from "axios";

export const instance = axios.create();

instance.defaults.baseURL = 'http://192.168.1.153:8009/';
// instance.defaults.withCredentials = true;

instance.interceptors.response.use(resp => {
    console.log(resp);
    return resp;
    }, async (error) => {
    console.log(error);
} )