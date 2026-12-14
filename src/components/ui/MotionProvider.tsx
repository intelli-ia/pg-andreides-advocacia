"use client";

import { MotionConfig } from "framer-motion";
import type { ReactNode } from "react";

/** Respeita a preferência de "reduzir movimento" do sistema. */
export default function MotionProvider({ children }: { children: ReactNode }) {
  return <MotionConfig reducedMotion="user">{children}</MotionConfig>;
}
