"use client";

import { MotionConfig } from "framer-motion";
import Spotlight from "./Spotlight";

export default function Providers({ children }: { children: React.ReactNode }) {
  return (
    <MotionConfig reducedMotion="user">
      <Spotlight />
      {children}
    </MotionConfig>
  );
}
