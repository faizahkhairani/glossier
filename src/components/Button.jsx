// ─── Variant styles ───────────────────────────────────────────────────────────
const variantStyles = {
  cream: [
    "bg-[#FDF0EE]", "text-[#1A1A1A]", "border border-[#F2C4BC]",
    "hover:bg-[#F2C4BC]", "focus-visible:ring-[#F2C4BC]",
  ],
  blush: [
    "bg-[#F2C4BC]", "text-[#1A1A1A]", "border border-[#F2C4BC]",
    "hover:bg-[#e8b0a7]", "focus-visible:ring-[#F2C4BC]",
  ],
  red: [
    "bg-[#C13030]", "text-[#FDF0EE]", "border border-[#C13030]",
    "hover:bg-[#9B2020]", "focus-visible:ring-[#C13030]",
  ],
  "red-dark": [
    "bg-[#9B2020]", "text-[#FDF0EE]", "border border-[#9B2020]",
    "hover:bg-[#7a1a1a]", "focus-visible:ring-[#9B2020]",
  ],
  muted: [
    "bg-[#6B6B6B]", "text-[#FDF0EE]", "border border-[#6B6B6B]",
    "hover:bg-[#555555]", "focus-visible:ring-[#6B6B6B]",
  ],
  dark: [
    "bg-[#1A1A1A]", "text-[#FDF0EE]", "border border-[#1A1A1A]",
    "hover:bg-[#333333]", "focus-visible:ring-[#1A1A1A]",
  ],
  // outline variants — border only, hover fills full red
  "outline-red": [
    "bg-transparent", "text-[#C13030]", "border border-[#C13030]",
    "hover:bg-[#C13030]", "hover:text-[#FDF0EE]",
    "focus-visible:ring-[#C13030]",
  ],
  "outline-dark": [
    "bg-transparent", "text-[#1A1A1A]", "border border-[#1A1A1A]",
    "hover:bg-[#1A1A1A]", "hover:text-[#FDF0EE]",
    "focus-visible:ring-[#1A1A1A]",
  ],
  "outline-blush": [
    "bg-transparent", "text-[#F2C4BC]", "border border-[#F2C4BC]",
    "hover:bg-[#C13030]", "hover:text-[#FDF0EE]", "hover:border-[#C13030]",
    "focus-visible:ring-[#F2C4BC]",
  ],
  ghost: [
    "bg-transparent", "text-[#6B6B6B]", "border border-transparent",
    "hover:bg-[#FDF0EE]", "hover:text-[#1A1A1A]",
    "focus-visible:ring-[#6B6B6B]",
  ],
};

// ─── Size styles — rounded-full, mobile-first ─────────────────────────────────
const sizeStyles = {
  sm: "px-4 py-1.5 text-xs gap-1 sm:px-5 sm:py-2 font-bold",
  md: "px-5 py-2 text-sm gap-1.5 sm:px-6 sm:py-2.5 sm:text-sm lg:px-7 lg:py-3 lg:text-base font-bold",
  lg: "px-6 py-2.5 text-base gap-2 sm:px-8 sm:py-3 sm:text-base lg:px-10 lg:py-3.5 lg:text-lg font-bold",
  xl: "px-8 py-3.5 text-lg gap-2 sm:px-10 sm:py-4 sm:text-xl lg:px-12 lg:py-5 lg:text-2xl font-bold",
};

// ─── Icon sizes (responsive) ──────────────────────────────────────────────────
const iconSizeMap = {
  sm: "w-3 h-3 sm:w-3.5 sm:h-3.5",
  md: "w-3.5 h-3.5 sm:w-4 sm:h-4 lg:w-5 lg:h-5",
  lg: "w-4 h-4 sm:w-5 sm:h-5 lg:w-6 lg:h-6",
  xl: "w-5 h-5 sm:w-6 sm:h-6 lg:w-7 lg:h-7",
};

// ─── Spinner ──────────────────────────────────────────────────────────────────
function Spinner({ className = "" }) {
  return (
    <svg className={`animate-spin ${className}`} xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
      <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
      <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8v4a4 4 0 00-4 4H4z" />
    </svg>
  );
}

// ─── Button ───────────────────────────────────────────────────────────────────
/**
 * @typedef {Object} ButtonProps
 * @property {'cream'|'blush'|'red'|'red-dark'|'muted'|'dark'|'outline-red'|'outline-dark'|'outline-blush'|'ghost'} [variant='red']
 * @property {'sm'|'md'|'lg'|'xl'} [size='md']
 * @property {boolean} [disabled]
 * @property {boolean} [loading]
 * @property {boolean} [fullWidth]
 * @property {React.ReactNode} [leftIcon]
 * @property {React.ReactNode} [rightIcon]
 * @property {string} [className]
 * @property {string} [href]
 * @property {React.ReactNode} [children]
 */

/**
 * @param {ButtonProps} props
 */
export function Button({
  variant = "red",
  size = "md",
  disabled = false,
  loading = false,
  fullWidth = false,
  leftIcon,
  rightIcon,
  className = "",
  children,
  href,
  ...rest
}) {
  const base = [
    "inline-flex items-center justify-center",
    "font-bold font-sans",          // sans-serif font
    "rounded-full",                    // pill / rounded full
    "transition-all duration-200 ease-in-out",
    "focus:outline-none focus-visible:ring-2 focus-visible:ring-offset-2",
    "select-none cursor-pointer",
    "disabled:opacity-50 disabled:cursor-not-allowed",
    "active:scale-[0.97]",
  ];

  const classes = [
    ...base,
    ...(variantStyles[variant] ?? variantStyles.red),
    sizeStyles[size] ?? sizeStyles.md,
    fullWidth ? "w-full" : "",
    className,
  ].join(" ").trim();

  const iconClass = iconSizeMap[size] ?? iconSizeMap.md;

  if (href) {
    return (
      <a href={href} className={classes} aria-busy={loading} {...rest}>
        {loading ? (
          <Spinner className={iconClass} />
        ) : leftIcon ? (
          <span className={iconClass}>{leftIcon}</span>
        ) : null}
        <span>{children}</span>
        {!loading && rightIcon && <span className={iconClass}>{rightIcon}</span>}
      </a>
    );
  }

  return (
    <button className={classes} disabled={disabled || loading} aria-busy={loading} {...rest}>
      {loading ? (
        <Spinner className={iconClass} />
      ) : leftIcon ? (
        <span className={iconClass}>{leftIcon}</span>
      ) : null}
      <span>{children}</span>
      {!loading && rightIcon && <span className={iconClass}>{rightIcon}</span>}
    </button>
  );
}

export default Button;
