"use client";

import { motion, type MotionProps } from "framer-motion";
import type { ComponentPropsWithoutRef, ElementType } from "react";

type FadeInProps<T extends ElementType> = {
  as?: T;
  delay?: number;
} & Omit<ComponentPropsWithoutRef<T>, "as"> &
  MotionProps;

export function FadeIn<T extends ElementType = "div">({
  as,
  delay = 0,
  children,
  ...props
}: FadeInProps<T>) {
  const Component = motion.create(as ?? "div");

  return (
    <Component
      initial={{ opacity: 0, y: 18 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-80px" }}
      transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1], delay }}
      {...props}
    >
      {children}
    </Component>
  );
}
