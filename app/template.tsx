"use client";

import { motion } from "motion/react";
import type { ReactNode } from "react";

/**
 * Page transition: each route fades in. Opacity only — a transform here would become the
 * containing block for the fixed pager and the sticky columns.
 */
export default function Template({ children }: { children: ReactNode }) {
  return (
    <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ duration: 0.45, ease: [0.32, 0.72, 0, 1] }}>
      {children}
    </motion.div>
  );
}
