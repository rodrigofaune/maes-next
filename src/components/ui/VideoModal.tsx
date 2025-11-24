"use client";

import * as Dialog from "@radix-ui/react-dialog";
import { X, Play } from "lucide-react";
import Image from "next/image";

interface VideoModalProps {
  videoSrc: string;
  thumbnailSrc: string;
  title: string;
}

export function VideoModal({ videoSrc, thumbnailSrc, title }: VideoModalProps) {
  return (
    <Dialog.Root>
      <Dialog.Trigger asChild>
        <button className="relative group cursor-pointer">
          <div className="relative h-96 w-full rounded-lg overflow-hidden shadow-xl">
            <Image
              src={thumbnailSrc}
              alt={title}
              fill
              className="object-cover group-hover:scale-105 transition-transform duration-300"
            />
            <div className="absolute inset-0 bg-black/30 group-hover:bg-black/50 transition-colors flex items-center justify-center">
              <div className="w-20 h-20 rounded-full bg-primary flex items-center justify-center group-hover:scale-110 transition-transform">
                <Play className="w-10 h-10 text-white ml-1" fill="white" />
              </div>
            </div>
          </div>
          <div className="mt-4">
            <h4 className="text-xl font-bold text-white">{title}</h4>
          </div>
        </button>
      </Dialog.Trigger>

      <Dialog.Portal>
        <Dialog.Overlay className="fixed inset-0 bg-black/80 backdrop-blur-sm z-50" />
        <Dialog.Content className="fixed top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 z-50 w-[95vw] max-w-5xl">
          <div className="relative bg-black rounded-lg overflow-hidden">
            <Dialog.Close className="absolute top-4 right-4 z-10 w-10 h-10 rounded-full bg-white/20 hover:bg-white/30 flex items-center justify-center transition-colors">
              <X className="w-6 h-6 text-white" />
            </Dialog.Close>

            <video
              controls
              autoPlay
              className="w-full aspect-video"
              src={videoSrc}
            >
              <source src={videoSrc} type="video/mp4" />
            </video>
          </div>
        </Dialog.Content>
      </Dialog.Portal>
    </Dialog.Root>
  );
}
