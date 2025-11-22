"use client";

import { useState } from "react";
import { ToastContainer, toast } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";

export default function Home() {
  const [loading, setLoading] = useState(false);
  const [uploadedFiles, setUploadedFiles] = useState<string[]>([]);

  const handleUpload = async (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];

    if (!file) {
      toast.error("Please select a file first.");
      return;
    }

    setLoading(true);

    const formData = new FormData();
    formData.append("file", file);

    try {
      const response = await fetch("/api/upload", {
        method: "POST",
        body: formData,
      });

      if (response.ok) {
        const data = await response.json();
        toast.success("File uploaded successfully!");
        setUploadedFiles((prev) => [...prev, data.url]);
      } else {
        const error = await response.json();
        toast.error(`Upload failed: ${error.error}`);
      }
    } catch (error) {
      console.error("Upload error:", error);
      toast.error("An error occurred during the upload.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="flex min-h-screen items-center justify-center bg-gray-100 font-sans">
      <main className="flex flex-col items-center justify-center w-full max-w-md p-6 bg-white rounded-lg shadow-md">
        <h1 className="text-2xl font-semibold mb-4">Upload a File</h1>
        <label
          htmlFor="fileInput"
          className={`w-full px-4 py-2 text-center ${
            loading ? "bg-gray-300" : "bg-blue-600 hover:bg-blue-700"
          } text-white font-medium rounded-lg cursor-pointer flex items-center justify-center`}
        >
          {loading ? (
            <div className="flex items-center gap-2">
              <div className="w-4 h-4 border-2 border-t-transparent border-white rounded-full animate-spin"></div>
              Uploading...
            </div>
          ) : (
            "Select and Upload File"
          )}
        </label>
        <input
          id="fileInput"
          type="file"
          onChange={handleUpload}
          className="hidden"
          disabled={loading}
        />
        <h2 className="mt-6 text-lg font-medium">Uploaded Files</h2>
        <ul className="mt-2 w-full text-sm text-gray-700">
          {uploadedFiles.map((url, index) => (
            <li key={index} className="mt-1">
              <a
                href={url}
                target="_blank"
                rel="noopener noreferrer"
                className="text-blue-500 underline"
              >
                {url}
              </a>
            </li>
          ))}
        </ul>
      </main>
      <ToastContainer
        position="top-center"
        autoClose={3000}
        hideProgressBar
        closeOnClick
        pauseOnHover
        draggable
        theme="colored"
      />
    </div>
  );
}
