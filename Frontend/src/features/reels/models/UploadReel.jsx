import { useMemo, useRef, useState } from "react";
import { X, Upload, Video } from "lucide-react";
import { useReel } from "../hooks/useReel";
import { useNavigate } from "react-router-dom";

const UploadReel = () => {
  const [file, setFile] = useState(null);
  const [caption, setCaption] = useState("");
  const { handleUploadReel, loading } = useReel();
  const navigate = useNavigate();

  const inputFile = useRef();

  if (loading) {
    return (
      <main className="w-full min-h-screen bg-slate-800 text-2xl text-slate-200 flex justify-center items-center">
        <h1>Reel Uploading....</h1>
      </main>
    );
  }

  const handleFileChange = () => {
      const selectedFile = inputFile.current.files[0];
      console.log(caption);
      
    if (selectedFile) {
      setFile(selectedFile);
    }
  };

  function onClose() {
    navigate("/reels");
  }

  const handleUpload = async () => {
    if (!file) {
      alert("Please select a video");
      return;
    }
    await handleUploadReel(file, caption);
    navigate("/reels");
    };
    
    const videoUrl = useMemo(() => {
      if (!file) return null;

      return URL.createObjectURL(file);
    }, [file]);
    
  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/70 backdrop-blur-sm lg:px-4 p-2">
      <div
        className="w-full max-w-md overflow-hidden rounded-2xl
                      bg-zinc-900 text-white shadow-2xl">
        {/* Header */}
        <div className="flex items-center justify-between border-b border-zinc-800 px-1.5 py-1 lg:px-5 lg:py-4">
          <h2 className="text-lg font-semibold">Create New Reel</h2>
          <button
            onClick={onClose}
            className="rounded-full p-2 hover:bg-zinc-800">
            <X size={20} />
          </button>
        </div>

        {/* Body */}
        <div className="lg:p-5 p-2">
          {/* Video Upload */}
          {!file ? (
            <label
              className="flex h-72 cursor-pointer flex-col
                         items-center justify-center rounded-xl
                         border-2 border-dashed border-zinc-700
                         bg-zinc-950 transition
                         hover:border-zinc-500">
              <Video size={42} className="mb-3 text-zinc-400" />

              <p className="font-medium">Select a video</p>

              <p className="mt-1 text-sm text-zinc-500">MP4, WebM or MOV</p>

              <input
                type="file"
                accept="video/*"
                ref={inputFile}
                className="hidden"
                onChange={handleFileChange}
              />
            </label>
          ) : (
            <div className="h-80 w-full overflow-hidden rounded-xl bg-black">
              <video
                src={videoUrl}
                controls
                className="h-full w-full object-contain"
              />

              <button
                onClick={() => setFile(null)}
                className="absolute right-3 top-3 rounded-full
                           bg-black/70 p-2 hover:bg-black">
                <X size={18} />
              </button>
            </div>
          )}

          {/* Caption */}
          <div className="mt-5">
            <label className="mb-2 block text-sm font-medium">Caption</label>

            <textarea
              value={caption}
              onChange={(e) => setCaption(e.target.value)}
              placeholder="Write a caption..."
              rows={3}
              maxLength={150}
              className="w-full resize-none rounded-xl
                         border border-zinc-700 bg-zinc-950
                         px-4 py-3 text-sm outline-none
                         placeholder:text-zinc-600
                         focus:border-zinc-400"
            />
          </div>

          {/* Upload Button */}
          <button
            onClick={handleUpload}
            disabled={!file}
            className="mt-4 flex w-full items-center
                       justify-center gap-2 rounded-xl
                       bg-white py-3 font-semibold
                       text-black transition
                       hover:bg-zinc-200
                       disabled:cursor-not-allowed
                       disabled:opacity-40">
            <Upload size={18} />
            Upload Reel
          </button>
        </div>
      </div>
    </div>
  );
};

export default UploadReel;
