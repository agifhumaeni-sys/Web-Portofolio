import Link from "next/link";

const variants = {
  primary:
    "bg-slate-900 text-white hover:bg-slate-800 border-transparent",
  secondary:
    "bg-slate-100 text-slate-900 hover:bg-slate-200 border-transparent",
  border:
    "bg-transparent text-slate-900 border border-red-500 hover:bg-slate-100",
  danger:
    "bg-red-600 text-white hover:bg-red-700 border-transparent",
  orange:
    "bg-[#E87532] text-white hover:opacity-90 border-transparent",
  blue:
    "bg-blue-700 text-white hover:opacity-90 border-transparent",
};

type SizeKey = "sm" | "md" | "lg";

const sizePadding = {
  sm: { base: "px-3 py-1.5", md: "md:px-3 md:py-1.5" },
  md: { base: "px-4 py-2", md: "md:px-4 md:py-2" },
  lg: { base: "px-6 py-3", md: "md:px-6 md:py-3" },
};

const sizeText = {
  sm: { base: "text-sm", md: "md:text-sm" },
  md: { base: "text-base", md: "md:text-base" },
  lg: { base: "text-lg", md: "md:text-lg" },
};

const iconSizes = {
  sm: { base: "[&>svg]:h-3.5 [&>svg]:w-3.5", md: "md:[&>svg]:h-3.5 md:[&>svg]:w-3.5" },
  md: { base: "[&>svg]:h-4 [&>svg]:w-4", md: "md:[&>svg]:h-4 md:[&>svg]:w-4" },
  lg: { base: "[&>svg]:h-5 [&>svg]:w-5", md: "md:[&>svg]:h-5 md:[&>svg]:w-5" },
};

export type ButtonSize =
  | SizeKey
  | {
      base?: SizeKey;
      md?: SizeKey;
    };

const iconPositions = {
  left: "flex-row",
  right: "flex-row-reverse",
  top: "flex-col",
  bottom: "flex-col-reverse",
};

interface CustomButtonProps {
  label: string;
  variant?: keyof typeof variants;
  size?: ButtonSize;
  href?: string;
  onClick?: () => void;
  type?: "button" | "submit" | "reset";
  icon?: React.ReactNode;
  iconPosition?: keyof typeof iconPositions;
  className?: string;
  disabled?: boolean;
}

function resolveSizeClasses(size: ButtonSize) {
  const mobileKey: SizeKey = typeof size === "string" ? size : size.base ?? "md";
  const desktopKey: SizeKey =
    typeof size === "string" ? size : size.md ?? mobileKey;

  return {
    padding: `${sizePadding[mobileKey].base} ${sizePadding[desktopKey].md}`,
    text: `${sizeText[mobileKey].base} ${sizeText[desktopKey].md}`,
    icon: `${iconSizes[mobileKey].base} ${iconSizes[desktopKey].md}`,
  };
}

export default function CustomButton({
  label,
  variant = "primary",
  size = "md",
  href,
  onClick,
  type = "button",
  icon,
  iconPosition = "left",
  className = "",
  disabled = false,
}: CustomButtonProps) {
  const resolved = resolveSizeClasses(size);

  const baseStyle =
    "inline-flex items-center justify-center gap-2 rounded-lg tracking-normal font-semibold transition-colors duration-200 cursor-pointer disabled:opacity-50 disabled:cursor-not-allowed";

  const combinedClassName = `${baseStyle} ${iconPositions[iconPosition]} ${variants[variant]} ${resolved.padding} ${resolved.text} ${className}`;

  const content = (
    <>
      {icon && <span className={`shrink-0 ${resolved.icon}`}>{icon}</span>}
      <span>{label}</span>
    </>
  );

  if (href) {
    return (
      <Link href={href} className={combinedClassName}>
        {content}
      </Link>
    );
  }

  return (
    <button
      type={type}
      onClick={onClick}
      disabled={disabled}
      className={combinedClassName}
    >
      {content}
    </button>
  );
}
