"use client";

import { useState, useEffect } from "react";
import Image from "next/image";
import { Upload, X, Loader2, Plus } from "lucide-react";

type GalleryItem = {
  id: number;
  title: string;
  imagePath: string;
  category: string;
};

export default function GalleryGrid() {
  const [items, setItems] = useState<GalleryItem[]>([]);
  const [loading, setLoading] = useState(true);
  const [showUpload, setShowUpload] = useState(false);
  const [uploading, setUploading] = useState(false);

  // Upload Form State
  const [password, setPassword] = useState("");
  const [title, setTitle] = useState("");
  const [file, setFile] = useState<File | null>(null);
  const [message, setMessage] = useState("");
  const [selectedImage, setSelectedImage] = useState<GalleryItem | null>(null);

  useEffect(() => {
    fetchGallery();
  }, []);

  const fetchGallery = async () => {
    try {
      const res = await fetch("/api/gallery");
      const data = await res.json();
      setItems(data);
    } catch (error) {
      console.error("Failed to fetch gallery:", error);
    } finally {
      setLoading(false);
    }
  };

  const handleUpload = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!file || !password) return;

    setUploading(true);
    setMessage("");

    const formData = new FormData();
    formData.append("file", file);
    formData.append("password", password);
    formData.append("title", title);

    try {
      const res = await fetch("/api/gallery", {
        method: "POST",
        body: formData,
      });

      if (res.ok) {
        setMessage("Upload successful!");
        setPassword("");
        setTitle("");
        setFile(null);
        fetchGallery(); // Refresh list
        setTimeout(() => setShowUpload(false), 1500);
      } else {
        const data = await res.json();
        setMessage(data.error || "Upload failed");
      }
    } catch (error) {
      setMessage("Something went wrong");
    } finally {
      setUploading(false);
    }
  };

  if (loading) {
    return (
      <div className="flex justify-center py-20">
        <Loader2 className="animate-spin text-amber-500 h-10 w-10" />
      </div>
    );
  }

  return (
    <>
      <div className="flex justify-end mb-6">
        <button
          onClick={() => setShowUpload(!showUpload)}
          className="text-xs text-amber-900/30 hover:text-amber-900 transition-colors flex items-center gap-1"
        >
          <Plus size={14} /> Admin Upload
        </button>
      </div>

      {/* Upload Modal */}
      {showUpload && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4 backdrop-blur-sm">
          <div className="bg-white rounded-3xl p-8 max-w-md w-full shadow-2xl relative animate-fade-in">
            <button
              onClick={() => setShowUpload(false)}
              className="absolute top-4 right-4 text-stone-400 hover:text-stone-600"
            >
              <X size={20} />
            </button>
            <h3 className="text-2xl font-bold text-amber-900 mb-6">
              Add New Photo
            </h3>

            <form onSubmit={handleUpload} className="space-y-4 text-black">
              <div>
                <label className="block text-sm font-medium text-stone-600 mb-1">
                  Admin Password
                </label>
                <input
                  type="password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  className="w-full px-4 py-2 rounded-xl border border-stone-200 focus:ring-2 focus:ring-amber-200 outline-none"
                  placeholder="Enter secret code"
                  required
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-stone-600 mb-1">
                  Caption / Title
                </label>
                <input
                  type="text"
                  value={title}
                  onChange={(e) => setTitle(e.target.value)}
                  className="w-full px-4 py-2 rounded-xl border border-stone-200 focus:ring-2 focus:ring-amber-200 outline-none"
                  placeholder="e.g. Bella at the park"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-stone-600 mb-1">
                  Image
                </label>
                <input
                  type="file"
                  accept="image/*"
                  onChange={(e) => setFile(e.target.files?.[0] || null)}
                  className="w-full text-sm text-stone-500 file:mr-4 file:py-2 file:px-4 file:rounded-full file:border-0 file:text-sm file:font-bold file:bg-amber-50 file:text-amber-700 hover:file:bg-amber-100"
                  required
                />
              </div>

              {message && (
                <p
                  className={`text-sm ${message.includes("success") ? "text-green-600" : "text-red-500"}`}
                >
                  {message}
                </p>
              )}

              <button
                type="submit"
                disabled={uploading}
                className="w-full py-3 bg-amber-600 hover:bg-amber-700 text-white font-bold rounded-xl transition-colors disabled:opacity-50 flex justify-center items-center gap-2"
              >
                {uploading ? (
                  <>
                    <Loader2 className="animate-spin h-5 w-5" /> Uploading...
                  </>
                ) : (
                  <>
                    <Upload size={18} /> Upload Photo
                  </>
                )}
              </button>
            </form>
          </div>
        </div>
      )}

      {/* Masonry Grid */}
      <div className="columns-1 md:columns-2 lg:columns-4 gap-6 space-y-6 mx-auto">
        {items.map((item) => (
          <div
            key={item.id}
            onClick={() => setSelectedImage(item)}
            className="group relative overflow-hidden rounded-2xl cursor-pointer bg-stone-100 break-inside-avoid"
          >
            <Image
              src={item.imagePath}
              alt={item.title}
              width={0}
              height={0}
              sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 25vw"
              className="w-full h-auto transition-transform duration-500 group-hover:scale-110"
            />

            {/* Overlay */}
            <div className="absolute inset-0 bg-linear-to-t from-black/60 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-end p-6">
              <p className="text-white font-medium">{item.title}</p>
            </div>
          </div>
        ))}
        {items.length === 0 && (
          <div className="col-span-full text-center py-20 text-stone-400">
            No photos in the gallery yet. Start uploading!
          </div>
        )}
      </div>

      {/* Lightbox Modal */}
      {selectedImage && (
        <div
          className="fixed inset-0 z-60 flex items-center justify-center bg-black/95 p-4 backdrop-blur-sm animate-fade-in"
          onClick={() => setSelectedImage(null)}
        >
          <button
            onClick={() => setSelectedImage(null)}
            className="absolute top-6 right-6 text-white/50 hover:text-white transition-colors p-2"
          >
            <X size={32} />
          </button>

          <div className="relative w-full h-full max-w-5xl max-h-[90vh] flex items-center justify-center pointer-events-none">
            <Image
              src={selectedImage.imagePath}
              alt={selectedImage.title}
              fill
              className="object-contain"
              quality={100}
              priority
              unoptimized
            />
          </div>

          <div className="absolute bottom-8 left-0 right-0 text-center text-white/90 pointer-events-none">
            <h3 className="text-xl font-bold">{selectedImage.title}</h3>
          </div>
        </div>
      )}
    </>
  );
}
