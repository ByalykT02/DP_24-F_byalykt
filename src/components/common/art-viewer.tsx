"use client";

import * as Dialog from "@radix-ui/react-dialog";
import Image from "next/image";
import { X } from "lucide-react";

type ViewerProps = {
  title: string;
  image: string;
  className: string;
  children: React.ReactNode;
};

export function ArtViewer({ title, image, className, children }: ViewerProps) {
  return (
    <Dialog.Root>
      <Dialog.Trigger aria-label={`Enlarge ${title}`} className={className}>
        {children}
      </Dialog.Trigger>
      <Dialog.Portal>
        <Dialog.Overlay className="fixed inset-0 z-[60] bg-primary" />
        <Dialog.Content
          className="fixed inset-4 z-[60] md:inset-10"
          aria-describedby={undefined}
        >
          <Dialog.Title className="sr-only">{title}</Dialog.Title>
          <Image
            src={image}
            alt={title}
            unoptimized
            fill
            className="object-contain"
          />
          <Dialog.Close
            aria-label="Close viewer"
            className="fixed right-4 top-4 grid size-11 place-items-center rounded-full bg-background"
          >
            <X size={20} />
          </Dialog.Close>
        </Dialog.Content>
      </Dialog.Portal>
    </Dialog.Root>
  );
}
