import Link from "next/link";
import React, { ComponentPropsWithoutRef } from "react";
import { LogoSvg } from "./SVGIcons";

type CompanyLogoProps = {
  href?: string;
  className?: string;
} & ComponentPropsWithoutRef<"a">;

function CompanyLogo(props: CompanyLogoProps) {
  const { href = "/", className, ...rest } = props;

  return (
    <Link
      href={href}
      className={`flex items-center gap-2 text-primary ${className ? className : ""}`}
      {...rest}
    >
      <LogoSvg className="h-9 w-9 shrink-0" />
      <span className="flex flex-col leading-none">
        <span className="font-title text-xl font-extrabold tracking-tight">
          KrishiHaat
        </span>
        <span className="mt-1 text-xs font-medium text-muted">
          Farm to home
        </span>
      </span>
    </Link>
  );
}

export default CompanyLogo;
