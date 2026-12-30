import { Slot } from "@radix-ui/react-slot";
import { cva, type VariantProps } from "class-variance-authority";
import { cn } from "@/lib/utils";

const buttonVariants = cva(
  "group/button inline-flex shrink-0 items-center justify-center gap-2 whitespace-nowrap rounded-control text-[0.9375rem] font-medium transition-[background-color,border-color,color,scale] duration-200 active:scale-[0.98] [&_svg]:size-4 [&_svg]:transition-transform [&_svg]:duration-300",
  {
    variants: {
      variant: {
        default: "bg-primary text-background hover:bg-[#a5ffcf]",
        outline:
          "border border-border-strong bg-background/60 text-foreground hover:border-white/35 hover:bg-raised",
      },
      size: { default: "h-12 px-5", sm: "h-9 px-3.5 text-sm" },
    },
    defaultVariants: { variant: "default", size: "default" },
  },
);

export function Button({
  asChild,
  variant,
  size,
  className,
  ...props
}: React.ComponentProps<"button"> &
  VariantProps<typeof buttonVariants> & { asChild?: boolean }) {
  const Comp = asChild ? Slot : "button";
  return (
    <Comp
      className={cn(buttonVariants({ variant, size }), className)}
      {...props}
    />
  );
}
