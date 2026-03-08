"use client";

import { useEffect, useRef, useState } from "react";
import { MotionValue, useMotionValueEvent } from "framer-motion";

const FRAME_COUNT = 75;

export default function ScrollyCanvas({
    scrollProgress,
}: {
    scrollProgress: MotionValue<number>;
}) {
    const canvasRef = useRef<HTMLCanvasElement>(null);
    const [images, setImages] = useState<HTMLImageElement[]>([]);

    // Preload images
    useEffect(() => {
        const loadedImages: HTMLImageElement[] = [];
        let loadedCount = 0;

        for (let i = 0; i < FRAME_COUNT; i++) {
            const img = new Image();
            // Format number to be 2 digits
            const frameNum = i.toString().padStart(2, "0");
            img.src = `/sequence/frame_${frameNum}_delay-0.066s.webp`;

            img.onload = () => {
                loadedCount++;
                if (loadedCount === FRAME_COUNT) {
                    setImages(loadedImages);
                }
            };

            loadedImages.push(img);
        }
    }, []);

    const renderFrame = (index: number) => {
        if (images.length === 0 || !canvasRef.current) return;

        const canvas = canvasRef.current;
        const ctx = canvas.getContext("2d");
        if (!ctx) return;

        const img = images[index];
        if (!img) return;

        // Set canvas dimensions to parent wrapper
        canvas.width = window.innerWidth;
        canvas.height = window.innerHeight;

        // Object-fit: cover logic
        const imgRatio = img.width / img.height;
        const canvasRatio = canvas.width / canvas.height;

        let drawWidth, drawHeight;
        let offsetX = 0;
        let offsetY = 0;

        if (canvasRatio > imgRatio) {
            drawWidth = canvas.width;
            drawHeight = canvas.width / imgRatio;
            offsetY = (canvas.height - drawHeight) / 2;
        } else {
            drawWidth = canvas.height * imgRatio;
            drawHeight = canvas.height;
            offsetX = (canvas.width - drawWidth) / 2;
        }

        ctx.clearRect(0, 0, canvas.width, canvas.height);
        ctx.drawImage(img, offsetX, offsetY, drawWidth, drawHeight);
    };

    // Initial render when images load
    useEffect(() => {
        if (images.length > 0) {
            // Small timeout to ensure canvas is painted and dimensions are readable
            setTimeout(() => renderFrame(0), 0);
        }

        const handleResize = () => {
            // Re-render current frame on resize
            const currentScroll = scrollProgress.get();
            const frameIndex = Math.min(
                FRAME_COUNT - 1,
                Math.floor(currentScroll * FRAME_COUNT)
            );
            renderFrame(frameIndex);
        };

        window.addEventListener("resize", handleResize);
        return () => window.removeEventListener("resize", handleResize);
    }, [images, scrollProgress]);

    // Sync scroll with frame
    useMotionValueEvent(scrollProgress, "change", (latest) => {
        if (images.length === 0) return;

        const frameIndex = Math.min(
            FRAME_COUNT - 1,
            Math.floor(latest * FRAME_COUNT)
        );

        requestAnimationFrame(() => renderFrame(frameIndex));
    });

    return (
        <div className="sticky top-0 h-screen w-full overflow-hidden bg-[#121212]">
            <canvas
                ref={canvasRef}
                className="block h-full w-full"
            />
            {images.length < FRAME_COUNT && (
                <div className="absolute inset-0 flex items-center justify-center text-white/50">
                    Loading Experience...
                </div>
            )}
        </div>
    );
}
