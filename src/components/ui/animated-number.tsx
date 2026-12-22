"use client";

interface AnimatedNumberProps {
  value: number;
  duration?: number;
  className?: string;
  minDigits?: number;
}

export function AnimatedNumber({
  value,
  className,
  minDigits,
}: AnimatedNumberProps) {
  const text = minDigits
    ? String(value).padStart(minDigits, "0")
    : value.toLocaleString("en-US");

  return <span className={className}>{text}</span>;
}
