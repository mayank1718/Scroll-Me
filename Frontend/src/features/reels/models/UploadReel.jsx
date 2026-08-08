import React, { useRef, useState } from "react";
import { useReel } from "../hooks/useReel";
import { useNavigate } from "react-router-dom";

const UploadReel = () => {
  const [caption, setCaption] = useState("");
  const videoFieldRef = useRef(null);
  const { handleUploadReel } = useReel();
  const navigate = useNavigate();
  const handleSubmit = async (e) => {
    e.preventDefault();
    const file = videoFieldRef.current.files[0];
    console.log("file:", file);
    console.log("caption:", caption);
    await handleUploadReel(file, caption);
    navigate("/reels");
  };

  return (
    <div className="w-full h-screen bg-slate-900 text-slate-200 flex justify-center items-center flex-col gap-2 lg:gap-5">
      <h1 className="text-3xl font-semibold">Select your post</h1>
      <form className="flex flex-col gap-3" onSubmit={handleSubmit}>
        <label className="bg-gray-500 px-3 py-2 rounded-xl" htmlFor="video">
          Select video
        </label>
        <input ref={videoFieldRef} type="file" id="video" name="video" hidden />

        <label className="font-semibold text-xl" htmlFor="caption">
          Caption:
        </label>
        <input
          value={caption}
          onChange={(e) => setCaption(e.target.value)}
          className="outline-none border-none px-3 py-2 bg-gray-500 rounded-xl"
          type="text"
          id="caption"
          name="caption"
          placeholder="Write caption"
        />
        <button className="outline-none font-semibold border-none px-3 transition-all ease-in duration-300 py-2 bg-slate-500 rounded-xl hover:bg-cyan-500 hover:text-slate-800 active:scale-95 ">
          Upload
        </button>
      </form>
    </div>
  );
};

export default UploadReel;
