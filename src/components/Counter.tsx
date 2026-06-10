import { motion, useMotionValue, useTransform, animate } from "framer-motion";
import { useEffect } from "react";

interface CounterProps {
  from?: number;
  to: number;
}

export default function Counter({
  from = 0,
  to,
}: CounterProps) {
  const count = useMotionValue(from);

  const rounded = useTransform(count, (latest) =>
    Math.round(latest)
  );

  useEffect(() => {
    const controls = animate(count, to, {
      duration: 2,
      ease: [0.22, 1, 0.36, 1],
    });

    return controls.stop;
  }, [count, to]);

  return (
    <motion.span>
      {rounded}
    </motion.span>
  );
}