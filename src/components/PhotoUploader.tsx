"use client";

import { useRef } from "react";
import { CameraAddIcon, RemoveIcon } from "./GoogleReviewIcons";

export interface PhotoItem {
  id: string;
  file: File;
  previewUrl: string;
}

interface PhotoUploaderProps {
  photos: PhotoItem[];
  onAddPhotos: (files: FileList) => void;
  onRemovePhoto: (id: string) => void;
}

export default function PhotoUploader({
  photos,
  onAddPhotos,
  onRemovePhoto,
}: PhotoUploaderProps) {
  const fileInputRef = useRef<HTMLInputElement>(null);

  return (
    <section className="px-4 md:px-8 pb-5" aria-label="Attach photos">
      <input
        ref={fileInputRef}
        type="file"
        accept="image/*"
        multiple
        onChange={(e) => {
          if (e.target.files && e.target.files.length > 0) {
            onAddPhotos(e.target.files);
            e.target.value = "";
          }
        }}
        className="hidden"
        aria-label="Upload photos"
      />

      <button
        type="button"
        onClick={() => fileInputRef.current?.click()}
        className="w-full h-11 md:h-12 rounded-full bg-[#292D3A] hover:bg-[#323747] active:bg-[#3B4154] transition-colors flex items-center justify-center gap-2.5 text-[#D2E3FC] text-[14px] md:text-[15px] font-medium cursor-pointer border border-[#3C4043]/50"
      >
        <CameraAddIcon className="w-5 h-5 text-[#8AB4F8]" />
        <span>Add photos</span>
      </button>

      {photos.length > 0 && (
        <div className="mt-3 animate-fade-slide">
          <div className="flex gap-2.5 md:gap-3.5 overflow-x-auto pb-2">
            {photos.map((p) => (
              <div
                key={p.id}
                className="relative w-[72px] h-[72px] md:w-[88px] md:h-[88px] rounded-xl md:rounded-2xl overflow-hidden border border-[#3C4043] shrink-0 bg-[#292D3A]"
              >
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src={p.previewUrl} alt={p.file.name} className="w-full h-full object-cover" />
                <button
                  type="button"
                  onClick={() => onRemovePhoto(p.id)}
                  aria-label={`Remove ${p.file.name}`}
                  className="absolute top-1 right-1 w-5 h-5 md:w-6 md:h-6 rounded-full bg-black/75 text-[#E8EAED] flex items-center justify-center hover:bg-black cursor-pointer"
                >
                  <RemoveIcon className="w-3 h-3 md:w-3.5 md:h-3.5" />
                </button>
              </div>
            ))}
          </div>
          <p className="text-[12px] md:text-[13px] text-[#9AA0A6] mt-1">
            {photos.length} {photos.length === 1 ? "photo" : "photos"} selected.
          </p>
        </div>
      )}
    </section>
  );
}
