import axios from 'axios';

export default axios.create({
    baseURL:'http://51.20.93.146:8080',
    headers: {
        'Content-Type': 'application/json',
    },
});
