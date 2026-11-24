import { useState, type HTMLAttributes, type ReactNode } from "react";
import { cn } from "@/lib/utils";

export type AvatarSize = "sm" | "default" | "lg" | "xl";

export interface AvatarProps extends HTMLAttributes<HTMLSpanElement> {
  src?: string;
  alt?: string;
  fallback?: ReactNode;
  size?: AvatarSize;
}

const sizeClass: Record<AvatarSize, string | false> = {
  sm: "vi-avatar-sm",
  default: false,
  lg: "vi-avatar-lg",
  xl: "vi-avatar-xl",
};

export const Avatar = ({
  src,
  alt = "",
  fallback,
  size = "default",
  className,
  ...props
}: AvatarProps) => {
  const [errored, setErrored] = useState(false);
  const showImage = Boolean(src) && !errored;

  return (
    <span className={cn("vi-avatar", sizeClass[size], className)} {...props}>
      {showImage ? (
        <img
          src={src}
          alt={alt}
          className="vi-avatar-image"
          onError={() => setErrored(true)}
        />
      ) : (
        <span className="vi-avatar-fallback">{fallback}</span>
      )}
    </span>
  );
};

Avatar.displayName = "Avatar";
