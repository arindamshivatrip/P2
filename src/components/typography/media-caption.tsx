import { createElement, type ComponentPropsWithoutRef, type ElementType } from "react";
import { cn } from "@/lib/utils";

type MediaCaptionProps<T extends ElementType = "figcaption"> = {
  as?: T;
} & Omit<ComponentPropsWithoutRef<T>, "as">;

// The one caption voice for images and videos in case studies: smaller, muted and
// italic, so it never reads as body text.
export function MediaCaption<T extends ElementType = "figcaption">({
  as,
  className,
  ...props
}: MediaCaptionProps<T>) {
  const Component = (as ?? "figcaption") as ElementType;

  return createElement(Component, {
    className: cn(
      "mt-2.5 max-w-[40rem] font-body text-[0.8125rem] italic leading-[1.45] text-text-muted",
      className
    ),
    ...props
  });
}
