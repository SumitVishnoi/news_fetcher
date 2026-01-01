import { createContext, useEffect, useState } from "react";
import api from "../config/axios";

export const NewsContext = createContext();

const NewsContextProvider = ({ children }) => {
  const [news, setNews] = useState([]);
  const [theme, setTheme] = useState(false)
  const [loading, setLoading] = useState(false)


  const fetchNews = async (url = "india") => {
    setLoading(true)
    try {
      const response = await api.get(
        `/everything?q=${url}&apiKey=${import.meta.env.VITE_API_KEY}`
      );
      setNews(response.data.articles);
      setLoading(false)
    } catch (error) {
      console.log(error);
      setLoading(false)
    }
  };

  useEffect(() => {
    fetchNews();
  }, []);

  const value = {
    news,
    setNews,
    fetchNews,
    theme, 
    setTheme,
    loading
  };

  return <NewsContext.Provider value={value}>{children}</NewsContext.Provider>;
};

export default NewsContextProvider;
