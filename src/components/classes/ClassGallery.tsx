"use client";

import Image from "next/image";
import { useRef, useState } from "react";
import { CLASS_PHOTOS as photos } from "@/lib/class-photos";

export default function ClassGallery() {
  const dialog = useRef<HTMLDialogElement>(null);
  const touchStart = useRef<number | null>(null);
  const [index, setIndex] = useState(0);
  const current = photos[index];

  function move(step: number) {
    setIndex((i) => (i + step + photos.length) % photos.length);
  }

  return (
    <>
      <div className="grid grid-cols-2 sm:grid-cols-6 gap-4 lg:gap-8">
        {photos.map((photo, i) => (
          <button
            type="button"
            key={photo.file}
            aria-haspopup="dialog"
            aria-label={`Enlarge photo: ${photo.alt}`}
            className={`print cursor-zoom-in motion-safe:transition-transform motion-safe:hover:rotate-0 focus-visible:outline-offset-4 ${
              photo.caption
                ? "sm:col-span-2 odd:-rotate-1 even:rotate-1 max-sm:first:col-span-2"
                : "col-span-2 sm:col-span-3"
            }`}
            onClick={() => {
              setIndex(i);
              dialog.current?.showModal();
            }}
          >
            <span className={`relative block ${photo.caption ? "aspect-[4/5]" : "aspect-[3/2]"}`}>
              <Image
                src={`/images/students/${photo.file}.webp`}
                alt={photo.alt}
                fill
                sizes={
                  photo.caption
                    ? "(max-width: 640px) 90vw, (max-width: 1152px) 32vw, 350px"
                    : "(max-width: 640px) 90vw, (max-width: 1152px) 48vw, 530px"
                }
                className="object-cover"
              />
            </span>
            {photo.caption && (
              <span className="block pt-2 font-hand text-2xl sm:text-3xl text-olive">
                {photo.caption}
              </span>
            )}
          </button>
        ))}
      </div>

      <dialog
        ref={dialog}
        aria-label="Class photos"
        className="fixed inset-0 m-auto w-[92vw] max-w-6xl max-h-none bg-transparent text-warm-white backdrop:bg-brown-deep/95"
        onClick={(event) => {
          if (event.target === event.currentTarget) event.currentTarget.close();
        }}
        onKeyDown={(event) => {
          if (event.key === "ArrowRight") move(1);
          if (event.key === "ArrowLeft") move(-1);
        }}
        onTouchStart={(event) => {
          touchStart.current = event.touches.length === 1 ? event.touches[0].clientX : null;
        }}
        onTouchEnd={(event) => {
          if (touchStart.current === null) return;
          const dx = event.changedTouches[0].clientX - touchStart.current;
          if (Math.abs(dx) > 60) move(dx < 0 ? 1 : -1);
          touchStart.current = null;
        }}
      >
        <div>
          <div className="flex items-center justify-between mb-2">
            <span aria-live="polite" aria-atomic="true">
              {index + 1} / {photos.length}
              <span className="sr-only">{current.alt}</span>
            </span>
            <button
              type="button"
              className="px-4 py-3 cursor-pointer hover:underline"
              onClick={() => dialog.current?.close()}
            >
              Close
            </button>
          </div>
          <div className="relative h-[calc(100dvh-10rem)]">
            <Image
              key={current.file}
              src={`/images/students/${current.file}.webp`}
              alt={current.alt}
              fill
              className="object-contain"
              sizes="(max-width: 1280px) 92vw, 1152px"
            />
          </div>
          <div className="flex justify-between items-center mt-2">
            <button
              type="button"
              className="p-3 cursor-pointer hover:underline"
              onClick={() => move(-1)}
            >
              Previous
            </button>
            <button
              type="button"
              className="p-3 cursor-pointer hover:underline"
              onClick={() => move(1)}
            >
              Next
            </button>
          </div>
        </div>
      </dialog>
    </>
  );
}
