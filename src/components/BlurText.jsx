import React from "react";
import { cn } from "@/lib/utils";

export default function BlurText({
  text = "",
  className = "",
  as: Component = "span",
  delay = 0,
}) {
 return (
    <Component
      className={cn(
        "inline-block will-change-transform",
        "animate-[blurIn_700ms_ease-out_forwards]",
        className
      )}
      style={{ animationDelay: `${delay}ms` }}
    >
      {text}
    </Component>
  );
}
