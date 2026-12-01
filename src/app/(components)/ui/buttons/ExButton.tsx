"use client";
import React from "react";

import { ExAnimatedButton } from "./ExAnimatedButton";
import { ExClassicButton } from "./ExClassicButton";

type ExButtonProps = {
  children: React.ReactNode;
  variant?: "animated" | "classic" | "outline" | "primary";
  onClick?: () => void;
  size?: "sm" | "md" | "lg";
  type?: "button" | "submit" | "reset";
  disabled?: boolean;
  className?: string;
};

export const ExButton = ({
  children,
  variant = "animated",
  onClick,
  size = "md",
  type = "button",
  disabled,
  className
}: ExButtonProps) => {
  if (variant === "classic") {
    return (
      <ExClassicButton
        onClick={onClick}
        type={type}
        size={size}
        disabled={disabled}
        className={className}
      >
        {children}
      </ExClassicButton>
    );
  }

  if (variant === "outline") {
    return (
      <button
        type={type}
        onClick={disabled ? undefined : onClick}
        disabled={disabled}
        className={`
          rounded-xl text-white font-medium
          border border-white/20 bg-transparent
          hover:bg-white/10 transition-all duration-300
          px-6 py-3 text-[14px]
          ${disabled ? "opacity-60 cursor-not-allowed" : ""}
          ${className || ""}
        `}
      >
        {children}
      </button>
    );
  }

  return (
    <ExAnimatedButton
      onClick={onClick}
      type={type}
      size={size}
      disabled={disabled}
      className={className}
    >
      {children}
    </ExAnimatedButton>
  );
};