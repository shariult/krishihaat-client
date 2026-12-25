import React, { ComponentPropsWithoutRef } from "react";
import Link from "next/link";
import Image from "next/image";
import { PiCheckCircleBold } from "react-icons/pi";
import { LogoSvg } from "@/components/ui/common/SVGIcons";

type AuthAsideProps = {
  heading: string;
  text: string;
  points: string[];
  image: string;
  className?: string;
} & ComponentPropsWithoutRef<"aside">;

function AuthAside(props: AuthAsideProps) {
  const { heading, text, points, image, className, ...rest } = props;

  return (
    <aside
      className={`relative hidden overflow-hidden bg-primary text-primary-content lg:block ${className ? className : ""}`}
      {...rest}
    >
      <Image
        src={image}
        alt=""
        fill
        sizes="50vw"
        className="object-cover opacity-25"
      />

      <div className="relative flex h-full min-h-screen flex-col justify-between p-12">
        <Link href="/" className="flex items-center gap-2">
          <LogoSvg className="h-10 w-10" />
          <span className="font-title text-2xl font-extrabold tracking-tight">
            KrishiHaat
          </span>
        </Link>

        <div className="max-w-md">
          <h2 className="heading-2 mb-4">{heading}</h2>
          <p className="mb-8 opacity-90">{text}</p>
          <ul className="space-y-3">
            {points.map((point) => (
              <li key={point} className="flex items-start gap-3">
                <PiCheckCircleBold className="mt-0.5 shrink-0 text-xl" />
                <span>{point}</span>
              </li>
            ))}
          </ul>
        </div>

        <p className="text-sm opacity-80">Farm to home, before the harvest.</p>
      </div>
    </aside>
  );
}

export default AuthAside;
