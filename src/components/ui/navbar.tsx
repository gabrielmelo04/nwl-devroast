import { forwardRef, type HTMLAttributes } from "react";
import { tv, type VariantProps } from "tailwind-variants";

const navbarVariants = tv({
  base: "flex items-center h-14 px-6 w-full border-b border-[#404040]",
  variants: {
    variant: {
      default: "bg-[#262626]",
      dark: "bg-[#0a0a0a]",
    },
  },
  defaultVariants: {
    variant: "default",
  },
});

export interface NavbarProps
  extends HTMLAttributes<HTMLDivElement>,
    VariantProps<typeof navbarVariants> {}

const NavbarRoot = forwardRef<HTMLDivElement, NavbarProps>(
  ({ className, variant, children, ...props }, ref) => {
    return (
      <div
        ref={ref}
        className={navbarVariants({ variant, className })}
        {...props}
      >
        {children}
      </div>
    );
  },
);

NavbarRoot.displayName = "NavbarRoot";

const navbarLogoVariants = tv({
  base: "flex items-center gap-2",
});

const NavbarLogo = forwardRef<HTMLDivElement, HTMLAttributes<HTMLDivElement>>(
  ({ className, children, ...props }, ref) => {
    return (
      <div ref={ref} className={navbarLogoVariants({ className })} {...props}>
        {children}
      </div>
    );
  },
);

NavbarLogo.displayName = "NavbarLogo";

const navbarLogoPromptVariants = tv({
  base: "font-mono text-xl font-bold text-[#10B981]",
});

const NavbarLogoPrompt = forwardRef<
  HTMLSpanElement,
  HTMLAttributes<HTMLSpanElement>
>(({ className, children, ...props }, ref) => {
  return (
    <span
      ref={ref}
      className={navbarLogoPromptVariants({ className })}
      {...props}
    >
      {children}
    </span>
  );
});

NavbarLogoPrompt.displayName = "NavbarLogoPrompt";

const navbarLogoTextVariants = tv({
  base: "font-mono text-lg font-medium text-[#F2F3F0]",
});

const NavbarLogoText = forwardRef<
  HTMLSpanElement,
  HTMLAttributes<HTMLSpanElement>
>(({ className, children, ...props }, ref) => {
  return (
    <span
      ref={ref}
      className={navbarLogoTextVariants({ className })}
      {...props}
    >
      {children}
    </span>
  );
});

NavbarLogoText.displayName = "NavbarLogoText";

const navbarLinksVariants = tv({
  base: "flex items-center gap-6",
});

const NavbarLinks = forwardRef<HTMLDivElement, HTMLAttributes<HTMLDivElement>>(
  ({ className, children, ...props }, ref) => {
    return (
      <div ref={ref} className={navbarLinksVariants({ className })} {...props}>
        {children}
      </div>
    );
  },
);

NavbarLinks.displayName = "NavbarLinks";

const navbarLinkVariants = tv({
  base: "font-mono text-[13px] text-[#9CA3AF] hover:text-[#F2F3F0] transition-colors",
});

const NavbarLink = forwardRef<
  HTMLAnchorElement,
  React.AnchorHTMLAttributes<HTMLAnchorElement>
>(({ className, children, ...props }, ref) => {
  return (
    <a ref={ref} className={navbarLinkVariants({ className })} {...props}>
      {children}
    </a>
  );
});

NavbarLink.displayName = "NavbarLink";

export {
  NavbarLink,
  NavbarLinks,
  NavbarLogo,
  NavbarLogoPrompt,
  NavbarLogoText,
  NavbarRoot,
  navbarVariants,
};
