import { motion, useReducedMotion } from "framer-motion";

const rise = 20;
const duration = 0.7;
const ease = [0.22, 1, 0.36, 1];

export default function SectionReveal({
  children,
  className,
  as = "div",
  delay = 0,
  ...rest
}) {
  const reduceMotion = useReducedMotion();

  if (reduceMotion) {
    const Tag = as;
    return (
      <Tag className={className} {...rest}>
        {children}
      </Tag>
    );
  }

  const MotionTag = motion[as];

  return (
    <MotionTag
      className={className}
      initial={{ opacity: 0, y: rise }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.2 }}
      transition={{ duration, ease, delay }}
      {...rest}
    >
      {children}
    </MotionTag>
  );
}
