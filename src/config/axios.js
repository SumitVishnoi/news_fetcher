import axios from 'axios'

const api = axios.create({
    baseURL: "https://newsapi.org/v2",
    timeout: 5000 //milli second
})

export default api