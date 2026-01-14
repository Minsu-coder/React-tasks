import { clsx } from "clsx";
import { twMerge } from "tailwind-merge";

const Button = ({
  children,
  onClick,
  variant = "primary",
  className,
  ...props
}) => {
  const variants = {
    primary: "bg-indigo-400 text-white hover:shadow-zinc-800",
    destructive: "bg-red-500 text-white hover:bg-red-600",
    outline: "border border-gray-500 text-gray-700 hover:bg-gray-100",
    ghost: "bg-transparent hover:bg-gray-100 text-gray-700",
  };

  const classes = twMerge(
    clsx(
      "px-4 py-2 rounded font-medium transition-colors",
      variants[variant],
      className
    )
  );

  return (
    <button onClick={onClick} className={classes} {...props}>
      {children}
    </button>
  );
};

export { Button };
