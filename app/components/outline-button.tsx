import Image from "next/image";

export function OutlineButton({
  children,
  href,
  icon,
  iconAfter = false,
  className = "",
  targetBlank = false,
  variant = "outline",
}: {
  children: React.ReactNode;
  href: string;
  icon?: string;
  iconAfter?: boolean;
  className?: string;
  targetBlank?: boolean;
  variant?: "outline" | "primary";
}) {
  return (
    <a className={`outline-button outline-button--${variant} ${className}`} href={href} target={targetBlank ? "_blank" : undefined} rel={targetBlank ? "noopener noreferrer" : undefined}>
      {!iconAfter && icon ? <Image src={icon} alt="" width={24} height={24} /> : null}
      <span>{children}</span>
      {iconAfter && icon ? <Image src={icon} alt="" width={24} height={24} /> : null}
    </a>
  );
}
