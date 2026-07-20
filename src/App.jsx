import { useState } from "react";
import "./App.css";
import axios from "axios";

function App() {
  const [images, setImages] = useState([]);
  const [index, setindex] = useState(1);
  const [loading, setLoading] = useState(false);

  const getdata = async (page) => {
    setLoading(true);
    try {
      const response = await axios.get(
        `https://picsum.photos/v2/list?page=${page}&limit=30`
      );

      setImages(response.data);
    } catch (err) {
      console.log(err);
    } finally {
      setLoading(false);
    }
  };

  if (images.length === 0) {
    return (
      <div className="bg-black h-screen text-white flex flex-col items-center justify-center gap-4">
        <h1>No images available</h1>

        <button
          onClick={() => getdata(index)}
          className="px-5 py-2 bg-blue-600 text-white rounded-lg shadow-md hover:bg-blue-500 hover:scale-105 active:scale-95 transition-all duration-200"
        >
          Get Images
        </button>
      </div>
    );
  }

  return (
    <div className="bg-black min-h-screen text-white p-5">

      {/* Loading Message */}
      {loading && (
        <h1 className="text-center text-3xl font-bold mb-5">
          Loading...
        </h1>
      )}

      {!loading && (
        <div className="grid grid-cols-6 gap-5">
          {images.map((img) => (
            <div key={img.id}>
              <img
                className="h-40 w-40 object-cover"
                src={img.download_url}
                alt={img.author}
              />
              <p>{img.author}</p>
            </div>
          ))}
        </div>
      )}

      <div className="flex justify-center gap-4 mt-6">
        <button
          onClick={() => {
            if (index > 1) {
              const newPage = index - 1;
              setindex(newPage);
              getdata(newPage);
            }
          }}
          className="px-5 py-2 bg-gray-700 text-white rounded-lg shadow-md hover:bg-gray-600 hover:scale-105 active:scale-95 transition-all duration-200"
        >
          Prev
        </button>
        <p className="text-xl">page {index}</p>
        <button
          onClick={() => {
            const newPage = index + 1;
            setindex(newPage);
            getdata(newPage);
          }}
          className="px-5 py-2 bg-blue-600 text-white rounded-lg shadow-md hover:bg-blue-500 hover:scale-105 active:scale-95 transition-all duration-200"
        >
          Next
        </button>
      </div>
    </div>
  );
}

export default App;