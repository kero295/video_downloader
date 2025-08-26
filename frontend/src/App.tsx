import { useState } from "react";
import axios, {AxiosError} from "axios";
import {Route,Routes, useNavigate} from "react-router-dom"
import Home from "./Home";
import Page from "./Page";

 export interface videoType {
    title: string;
    duration: number;
    thumbnail: string;
    download_links: string[];
  }

function App() {


  const navigate = useNavigate();
  

  const [url, setUrl] = useState<string | null>(null);
  const [data, setData] = useState<videoType | null>(null);
  const [loading, setLoading] = useState<boolean>(false);

  const handleDownload = async () => {

    if(!url) return;
    setLoading(true);

    try {
      const res = await axios.post("http://127.0.0.1:8000/download/", {url})
      setData(res.data);
      setLoading(false);
      navigate("page");
    } catch(err){

     const errorMessage = err instanceof AxiosError 
      ? err.response?.data?.message || err.message || "Failed to fetch video info"
      : "An unexpected error occurred"; 
    
    console.error(errorMessage);

    alert(errorMessage); 
    setLoading(false);
    }
  }

  

  return (   
  <Routes>
    <Route path="/" element={<Home url={url} setUrl={setUrl} handleDownload={handleDownload}  loading={loading}/>} />
    <Route path="page" element={<Page data={data} />} />
  </Routes>  

   
  );
}

export default App;
