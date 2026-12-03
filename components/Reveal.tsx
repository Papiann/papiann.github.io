"use client";

import { motion, type HTMLMotionProps } from "motion/react";

const tags = { div: motion.div, figure: motion.figure, section: motion.section, header: motion.header, li: motion.li };

type Props = HTMLMotionProps<"div"> & { as?: keyof typeof tags; delay?: number };

/** Fades and lifts content in once as it enters the viewport (motion.md › brief, plays once). */
export function Reveal({ as = "div", delay = 0, children, ...rest }: Props) {
  const Tag = tags[as] as typeof motion.div;
  return (
    <Tag
      initial={{ opacity: 0, y: 16 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.12 }}
      transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1], delay }}
      {...rest}
    >
      {children}
    </Tag>
  );
}
