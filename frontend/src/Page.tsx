import { Link } from "react-router-dom";
import { videoType } from "./App";

interface Props {
  data: videoType | null;
}

const Page: React.FC<Props> = ({ data }) => {
  // Convert filesize from bytes to MB
  const formatFileSize = (bytes: number | null): string => {
    if (!bytes) return ""; // Return empty string if no size
    const mb = bytes / (1024 * 1024);
    return `${mb.toFixed(2)} MB`;
  };

  return (
    <div className="flex flex-col justify-center items-center min-h-screen bg-gray-100 p-4">
      <div className="w-full max-w-2xl bg-white rounded-lg shadow-lg p-6 md:p-8">
        {data ? (
          <div className="flex flex-col gap-6">
            {/* Title */}
            <h1 className="text-3xl md:text-4xl font-extrabold text-blue-600 text-center">
              {data.title}
            </h1>

            {/* Thumbnail */}
            {data.thumbnail ? (
              <img
                src={data.thumbnail}
                alt={data.title}
                className="w-full max-w-md mx-auto rounded-md shadow-md object-cover"
                onError={(e) => (e.currentTarget.src = "https://via.placeholder.com/400x225?text=Thumbnail+Not+Available")}
              />
            ) : (
              <div className="w-full max-w-md mx-auto bg-gray-200 rounded-md shadow-md flex items-center justify-center h-48">
                <p className="text-gray-500 text-lg">No thumbnail available</p>
              </div>
            )}

            {/* Duration */}
            <p className="text-lg text-gray-700 text-center">
              Duration: {data.duration} seconds
            </p>

            {/* Download Links */}
            <div className="flex flex-col gap-4">
              <h2 className="text-xl font-semibold text-gray-700">Download Links</h2>
              {data.download_links.length > 0 ? (
                <ul className="grid gap-3">
                  {data.download_links.map((link, index) => (
                    <li key={index} className="flex items-center gap-4">
                      <span className="text-gray-600 font-medium min-w-[100px]">
                        {link.format || "Unknown"} ({link.ext})
                      </span>
                      <a
                        href={link.url}
                        className="flex-grow text-center bg-blue-600 text-white py-2 px-4 rounded-md hover:bg-blue-700 transition-colors duration-300"
                        target="_blank"
                        rel="noopener noreferrer"
                      >
                        Download ({link.format} {formatFileSize(link.filesize)})
                      </a>
                    </li>
                  ))}
                </ul>
              ) : (
                <p className="text-gray-500">No download links available</p>
              )}
            </div>

            {/* Back to Home */}
            <Link
              to="/"
              className="mt-4 text-center text-blue-600 hover:text-blue-800 font-medium"
            >
              Back to Home
            </Link>
          </div>
        ) : (
          <div className="text-center">
            <p className="text-lg text-gray-500">No video data available</p>
            <Link
              to="/"
              className="mt-4 inline-block text-blue-600 hover:text-blue-800 font-medium"
            >
              Back to Home
            </Link>
          </div>
        )}
      </div>
    </div>
  );
};

export default Page;