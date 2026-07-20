import React, { useState } from "react";

function App() {
  const [Title, setTitle] = useState('');
  const [Details, setDetails] = useState('');
  const [Notes, setNotes] = useState([]);

  function HandleSubmit(e) {
    e.preventDefault();
    const temp = {};
    temp.title = Title;
    temp.details = Details;
    setNotes([...Notes, temp]);
    setTitle('');
    setDetails('');
  }

  function HandleDelete(index) {
    const updatedNotes = [...Notes];
    updatedNotes.splice(index, 1);
    setNotes(updatedNotes);
  }

  return (
    <div className="min-h-screen bg-black text-white">
      <div className="flex flex-col lg:flex-row">

        {/* LEFT SIDE */}
        <div className="w-full lg:w-1/2 p-8">
          <h1 className="text-5xl font-bold mb-8">Add Notes</h1>

          <form
            onSubmit={(e) => HandleSubmit(e)}
            className="flex flex-col gap-6"
          >
            <input
              type="text"
              placeholder="Enter Notes Heading"
              className="border-2 border-white rounded-md bg-black p-4 text-lg outline-none"
              value={Title}
              onChange={(e) => setTitle(e.target.value)}
            />

            <textarea
              placeholder="Write Details"
              rows="8"
              className="border-2 border-white rounded-md bg-black p-4 text-lg outline-none resize-none"
              value={Details}
              onChange={(e) => setDetails(e.target.value)}
            ></textarea>

            <button
              className="bg-white text-black font-bold text-xl rounded-md py-3 hover:bg-gray-200 transition"
            >
              Add Note
            </button>
          </form>
        </div>

        {/* Divider (Desktop only) */}
        <div className="hidden lg:block w-[3px] bg-white"></div>

        {/* RIGHT SIDE */}
        <div className="w-full lg:w-1/2 p-8">
          <h1 className="text-5xl font-bold mb-8">Recent Notes</h1>

          <div className="flex flex-wrap gap-6">
            {Notes.map((Note, index) => {
              return (
                <div
                  key={index}
                  className="relative w-48 min-h-48 bg-yellow-200 p-5 pb-12 shadow-[4px_4px_10px_rgba(0,0,0,0.4)] text-gray-900 break-words rounded-sm"
                >
                  {/* Folded corner */}
                  <div className="absolute top-0 right-0 w-0 h-0 border-solid [border-width:0_30px_30px_0] [border-color:transparent_#d4b000_transparent_transparent]"></div>

                  <h2 className="font-bold text-lg mb-2">{Note.title}</h2>
                  <p className="text-sm leading-snug">{Note.details}</p>

                  {/* Delete Button */}
                  <button
                    onClick={() => HandleDelete(index)}
                    className="absolute bottom-3 left-1/2 -translate-x-1/2 w-4/5 bg-red-500 text-white font-bold text-sm py-1.5 rounded-md cursor-pointer transition-all duration-100 active:bg-black active:scale-95"
                  >
                    Delete
                  </button>
                </div>
              );
            })}
          </div>
        </div>

      </div>
    </div>
  );
}

export default App;