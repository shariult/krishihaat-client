"use client";

import React, { ComponentPropsWithoutRef } from "react";
import { useSearchParams } from "next/navigation";
import toast from "react-hot-toast";
import { GoogleSvg } from "@/components/ui/common/SVGIcons";
import authClient from "@/lib/authClient";
import getRedirectPath from "@/lib/getRedirectPath";

type SocialSignInProps = {
  className?: string;
  children?: React.ReactNode;
} & ComponentPropsWithoutRef<"button">;

function SocialSignIn(props: SocialSignInProps) {
  const { className, children, ...rest } = props;
  const searchParams = useSearchParams();

  async function socialSignInHandler(provider: string) {
    const { error } = await authClient.signIn.social({
      provider,
      callbackURL: getRedirectPath(searchParams.get("redirect")),
      errorCallbackURL: "/signin",
    });
    if (error) {
      toast.error(error.message ?? "Something went wrong!");
      return;
    }
    toast.loading(`Redirecting to ${provider.toUpperCase()}!`);
  }
  return (
    <button
      type="button"
      className={`btn btn-outline ${className ? className : ""}`}
      onClick={() => {
        socialSignInHandler("google");
      }}
      {...rest}
    >
      <GoogleSvg className="w-4" />
      Continue with Google
    </button>
  );
}

export default SocialSignIn;
