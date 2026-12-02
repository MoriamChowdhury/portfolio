"use client";
import dynamic from "next/dynamic";

// Loads the 3D scene only in the browser, so it never slows down the server render.
const BackgroundScene = dynamic(() => import("./BackgroundScene"), { ssr: false });

export default function BackgroundClient() {
  return <BackgroundScene />;
}