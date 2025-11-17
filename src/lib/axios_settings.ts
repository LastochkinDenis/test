import axios from "axios";

axios.defaults.baseURL = 'http://192.168.1.153:8009/'


axios.interceptors.response.use(resp => {
    console.log(resp);
    return resp;
    }, async (error) => {
    console.log(error);
} )