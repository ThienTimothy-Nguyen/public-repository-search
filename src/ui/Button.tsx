import type { ComponentPropsWithoutRef } from "react";

export default function Button({
  children,
  className = "",
  ...props
}: ComponentPropsWithoutRef<"button">) {
  return (
    <button
      className={`button ${className}`}
      {...props}
    >
      {children}
    </button>
  )
}
