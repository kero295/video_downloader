interface HomeProps {
  url: string | null;
  setUrl: React.Dispatch<React.SetStateAction<string | null>>;
  handleDownload: () => Promise<void>;
  loading: boolean;
}

const Home = ({url, setUrl, handleDownload, loading}: HomeProps) => {
  return (
   
   <div className="flex flex-col justify-center items-center h-screen bg-gray-100 p-4">

   

    <h1 className="text-4xl font-extrabold text-blue-600 tracking-tight leading-tight mb-8">
        Video Downloader
    </h1>

    <div className="flex align-center space-x-2 w-full max-w-lg">
        <input
        type="text" 
        placeholder="Enter video URL" 
        className="flex-grow p-4 border rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
        value={url}
        onChange={(e) => setUrl(e.target.value)}
        />
        
        <button
        className="bg-blue-600 text-white py-4 px-6 rounded-md hover:bg-blue-700 transition-colors duration-300"
        onClick={handleDownload}
        >
         {loading ? "Loading..." : "Get Video"}
        </button>
    </div>

</div>
  )
}

export default Home
