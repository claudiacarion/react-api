import { useState, useEffect } from "react";

const useFetch = (endpoint = "") => {
  const [data, setData] = useState(null);
  const API_ENDPOINT = `${import.meta.env.VITE_API_ENDPOINT}${endpoint}`;

  const getData = async () => {
    try {
      const response = await fetch(API_ENDPOINT);
      const booksData = await response.json();
      setData(booksData.data);
    } catch (error) {
      console.log(`Error: ${error}`);
    }
  };

  useEffect(() => {
    getData();
  }, [endpoint]);

  return data
};

export default useFetch
