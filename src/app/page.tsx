"use client";

import { useState } from "react";

export default function Home() {
  const [image, setImage] = useState<File | null>(null);
  const [loading, setLoading] = useState(false);
  const [uploadedUrl, setUploadedUrl] = useState<string | null>(null);

  // 1. Dosya Seçme Fonksiyonu
  const uploadFile = async (file: File) => {
    setImage(file);
    setLoading(true);

    const formData = new FormData();
    formData.append("file", file);

    try {
      // Backend'e İstek At
      const response = await fetch("/api/upload", {
        method: "POST",
        body: formData,
      });

      const data = await response.json();

      if (response.ok) {
        // Başarılıysa linki kaydet
        setUploadedUrl(data.imageUrl);
      } else {
        alert("Hata: " + data.error);
      }
    } catch (error) {
      console.error("Yükleme hatası:", error);
      alert("Bir şeyler ters gitti.");
    } finally {
      setLoading(false);
    }
  };

  // Inputtan dosya seçilince
  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) {
      uploadFile(e.target.files[0]);
    }
  };

  // Sürükle-Bırak Olayları
  const handleDrop = (e: React.DragEvent<HTMLDivElement>) => {
    e.preventDefault();
    if (e.dataTransfer.files && e.dataTransfer.files[0]) {
      uploadFile(e.dataTransfer.files[0]);
    }
  };

  const handleDragOver = (e: React.DragEvent<HTMLDivElement>) => {
    e.preventDefault(); // Bunu yapmazsan tarayıcı resmi yeni sekmede açar!
  };

  // --- EKRAN 1: YÜKLENİYOR (LOADING) ---
  if (loading) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-gray-50">
        <div className="w-full max-w-md rounded-xl bg-white p-8 shadow-lg">
          <h2 className="text-xl font-semibold text-gray-700 mb-4">Yükleniyor...</h2>
          <div className="w-full bg-gray-200 rounded-full h-2.5">
            <div className="bg-blue-600 h-2.5 rounded-full animate-pulse w-full"></div>
          </div>
        </div>
      </div>
    );
  }

  // --- EKRAN 2: BAŞARILI (SUCCESS) ---
  if (uploadedUrl) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-gray-50">
        <div className="w-full max-w-md rounded-xl bg-white p-8 shadow-lg text-center">
          <div className="flex justify-center mb-4">
            <div className="bg-green-100 p-3 rounded-full">
              <svg className="w-8 h-8 text-green-600" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M5 13l4 4L19 7"></path></svg>
            </div>
          </div>
          <h2 className="text-xl font-bold text-gray-700 mb-2">Başarıyla Yüklendi!</h2>
          
          {/* Yüklenen Resim */}
          <div className="mt-4 mb-6 rounded-xl overflow-hidden border">
            <img src={uploadedUrl} alt="Uploaded" className="w-full h-auto object-cover" />
          </div>

          {/* Link Kopyalama Alanı */}
          <div className="flex items-center bg-gray-100 p-1 rounded-lg border border-gray-200">
            <p className="flex-1 text-xs text-gray-500 truncate px-2">{window.location.origin}{uploadedUrl}</p>
            <button 
              onClick={() => navigator.clipboard.writeText(window.location.origin + uploadedUrl)}
              className="bg-blue-500 hover:bg-blue-600 text-white text-xs px-4 py-2 rounded-md transition"
            >
              Kopyala
            </button>
          </div>

          <button onClick={() => { setUploadedUrl(null); setImage(null); }} className="mt-6 text-sm text-gray-500 hover:underline">
            Yeni Resim Yükle
          </button>
        </div>
      </div>
    );
  }

  // --- EKRAN 3: YÜKLEME FORMU (DEFAULT) ---
  return (
    <div className="flex min-h-screen items-center justify-center bg-gray-50 p-4">
      <div className="w-full max-w-md rounded-xl bg-white p-8 shadow-lg text-center">
        <h1 className="text-2xl font-semibold text-gray-700 mb-2">Resmini Yükle</h1>
        <p className="text-gray-500 text-sm mb-8">Dosyan Jpeg, Png,... olmalı</p>

        {/* Sürükle Bırak Alanı - Artık Fonksiyonlu! */}
        <div 
          onDrop={handleDrop}
          onDragOver={handleDragOver}
          className="flex flex-col items-center justify-center rounded-2xl border-2 border-dashed border-blue-400 bg-blue-50 p-10 transition-colors hover:bg-blue-100 cursor-pointer"
        >
          <svg className="w-20 h-20 text-blue-300 mb-4" fill="currentColor" viewBox="0 0 20 20">
            <path fillRule="evenodd" d="M4 3a2 2 0 00-2 2v10a2 2 0 002 2h12a2 2 0 002-2V5a2 2 0 00-2-2H4zm12 12H4l4-8 3 6 2-4 3 6z" clipRule="evenodd" />
          </svg>
          <p className="text-gray-400 text-sm mb-6">Sürükle ve Bırak</p>
        </div>

        <p className="text-gray-400 text-sm my-4">veya</p>

        <label className="cursor-pointer rounded-lg bg-blue-500 px-6 py-3 text-sm font-medium text-white transition hover:bg-blue-600 shadow-md">
          Dosya Seç
          <input type="file" className="hidden" accept="image/*" onChange={handleFileChange} />
        </label>
      </div>
    </div>
  );
}