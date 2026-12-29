import { type ReactNode } from 'react';
import { motion, useReducedMotion } from 'framer-motion';

export const EASE_EDITORIAL = [0.22, 1, 0.36, 1] as const;

interface LineRevealProps {
  lines: string[];
  className?: string;
  as?: 'h1' | 'h2' | 'h3';
  immediate?: boolean;
  delay?: number;
}

/**
 * Cinematic line-by-line clipping mask reveal for hero and major editorial headlines.
 */
export function LineReveal({
  lines,
  className = '',
  as: Tag = 'h1',
  immediate = false,
  delay = 0,
}: LineRevealProps) {
  const shouldReduceMotion = useReducedMotion();

  if (shouldReduceMotion) {
    return (
      <Tag className={className}>
        {lines.map((line, i) => (
          <span key={i} className="block">
            {line}
          </span>
        ))}
      </Tag>
    );
  }

  return (
    <Tag className={className}>
      {lines.map((line, i) => (
        <span key={i} className="block overflow-hidden">
          <motion.span
            className="block"
            initial={{ y: '105%', opacity: 0 }}
            {...(immediate
              ? { animate: { y: '0%', opacity: 1 } }
              : {
                  whileInView: { y: '0%', opacity: 1 },
                  viewport: { once: true, amount: 0.2 },
                })}
            transition={{
              duration: 0.95,
              delay: delay + i * 0.16,
              ease: EASE_EDITORIAL,
            }}
          >
            {line}
          </motion.span>
        </span>
      ))}
    </Tag>
  );
}

interface WordRevealProps {
  text: string;
  className?: string;
  as?: 'h2' | 'h3' | 'p';
  delay?: number;
}

/**
 * Word-by-word clipping reveal for section headings.
 */
export function WordReveal({
  text,
  className = '',
  as: Tag = 'h2',
  delay = 0,
}: WordRevealProps) {
  const shouldReduceMotion = useReducedMotion();
  const words = text.split(' ');

  if (shouldReduceMotion) {
    return <Tag className={className}>{text}</Tag>;
  }

  return (
    <Tag className={className}>
      {words.map((word, i) => (
        <span key={i} className="inline-block overflow-hidden align-bottom mr-[0.26em]">
          <motion.span
            className="inline-block"
            initial={{ y: '100%', opacity: 0 }}
            whileInView={{ y: '0%', opacity: 1 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{
              duration: 0.65,
              delay: delay + i * 0.045,
              ease: EASE_EDITORIAL,
            }}
          >
            {word}
          </motion.span>
        </span>
      ))}
    </Tag>
  );
}

interface EditorialLineHeadingProps {
  eyebrow: string;
  title: string;
  className?: string;
  eyebrowClassName?: string;
  titleClassName?: string;
  lineColorClass?: string;
}

/**
 * Expanding decorative line followed by eyebrow and heading reveal.
 */
export function EditorialLineHeading({
  eyebrow,
  title,
  className = '',
  eyebrowClassName = 'text-xs font-semibold uppercase tracking-[0.2em] text-[#48C93F]',
  titleClassName = 'mt-3 font-editorial text-4xl font-semibold text-[#183D2B] sm:text-5xl',
  lineColorClass = 'bg-[#48C93F]',
}: EditorialLineHeadingProps) {
  const shouldReduceMotion = useReducedMotion();

  return (
    <div className={className}>
      <div className="flex items-center gap-3">
        <motion.span
          aria-hidden="true"
          className={`h-px w-10 origin-left ${lineColorClass}`}
          initial={shouldReduceMotion ? false : { scaleX: 0 }}
          whileInView={{ scaleX: 1 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.6, ease: EASE_EDITORIAL }}
        />
        <motion.p
          className={eyebrowClassName}
          initial={shouldReduceMotion ? false : { opacity: 0, x: -8 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.5, delay: 0.15, ease: EASE_EDITORIAL }}
        >
          {eyebrow}
        </motion.p>
      </div>
      <WordReveal text={title} className={titleClassName} delay={0.18} />
    </div>
  );
}

interface ParagraphRevealProps {
  children: ReactNode;
  className?: string;
  delay?: number;
  immediate?: boolean;
}

/**
 * Subtle fade-and-rise transition for body paragraphs and supporting copy.
 */
export function ParagraphReveal({
  children,
  className = '',
  delay = 0.15,
  immediate = false,
}: ParagraphRevealProps) {
  const shouldReduceMotion = useReducedMotion();

  if (shouldReduceMotion) {
    return <div className={className}>{children}</div>;
  }

  return (
    <motion.div
      className={className}
      initial={{ opacity: 0, y: 14 }}
      {...(immediate
        ? { animate: { opacity: 1, y: 0 } }
        : {
            whileInView: { opacity: 1, y: 0 },
            viewport: { once: true, amount: 0.2 },
          })}
      transition={{ duration: 0.6, delay, ease: EASE_EDITORIAL }}
    >
      {children}
    </motion.div>
  );
}

/**
 * Scroll-triggered section label (e.g. "WHAT WE DO", "OUR IMPACT").
 */
export function ScrollLabel({
  children,
  className = '',
  delay = 0,
}: {
  children: ReactNode;
  className?: string;
  delay?: number;
}) {
  const shouldReduceMotion = useReducedMotion();
  if (shouldReduceMotion) return <p className={className}>{children}</p>;

  return (
    <motion.p
      className={className}
      initial={{ opacity: 0, y: 12 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.18 }}
      transition={{ duration: 0.5, delay, ease: EASE_EDITORIAL }}
    >
      {children}
    </motion.p>
  );
}

/**
 * Scroll-triggered line-by-line heading with overflow-hidden mask (y: 35px -> 0, 800ms, 150ms stagger).
 */
export function ScrollHeading({
  lines,
  className = '',
  as: Tag = 'h2',
  delay = 0.08,
}: {
  lines: string[];
  className?: string;
  as?: 'h1' | 'h2' | 'h3';
  delay?: number;
}) {
  const shouldReduceMotion = useReducedMotion();

  if (shouldReduceMotion) {
    return (
      <Tag className={className}>
        {lines.map((line, i) => (
          <span key={i} className="block">
            {line}
          </span>
        ))}
      </Tag>
    );
  }

  return (
    <Tag className={className}>
      {lines.map((line, i) => (
        <span key={i} className="block overflow-hidden">
          <motion.span
            className="block"
            initial={{ y: 35, opacity: 0 }}
            whileInView={{ y: 0, opacity: 1 }}
            viewport={{ once: true, amount: 0.18 }}
            transition={{
              duration: 0.8,
              delay: delay + i * 0.15,
              ease: EASE_EDITORIAL,
            }}
          >
            {line}
          </motion.span>
        </span>
      ))}
    </Tag>
  );
}

/**
 * Scroll-triggered paragraph reveal (y: 20px -> 0, 650ms, 180ms delay).
 */
export function ScrollParagraph({
  children,
  className = '',
  delay = 0.18,
}: {
  children: ReactNode;
  className?: string;
  delay?: number;
}) {
  const shouldReduceMotion = useReducedMotion();
  if (shouldReduceMotion) return <div className={className}>{children}</div>;

  return (
    <motion.div
      className={className}
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.18 }}
      transition={{ duration: 0.65, delay, ease: EASE_EDITORIAL }}
    >
      {children}
    </motion.div>
  );
}

/**
 * General scroll-triggered reveal wrapper.
 */
export function ScrollReveal({
  children,
  className = '',
  delay = 0,
}: {
  children: ReactNode;
  className?: string;
  delay?: number;
}) {
  const shouldReduceMotion = useReducedMotion();
  if (shouldReduceMotion) return <div className={className}>{children}</div>;

  return (
    <motion.div
      className={className}
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.18 }}
      transition={{ duration: 0.7, delay, ease: EASE_EDITORIAL }}
    >
      {children}
    </motion.div>
  );
}
