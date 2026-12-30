"use client";

import React, { ComponentPropsWithoutRef } from "react";
import { PiSignOutBold } from "react-icons/pi";
import useSignOut from "@/components/ui/user/useSignOut";

type UserSignOutProps = {
  className?: string;
  children?: React.ReactNode;
} & ComponentPropsWithoutRef<"button">;

function UserSignOut(props: UserSignOutProps) {
  const { className, children, ...rest } = props;
  const signOut = useSignOut();

  return (
    <button
      type="button"
      className={`text-error text-base ${className ? className : ""}`}
      onClick={signOut}
      {...rest}
    >
      <PiSignOutBold />
      Sign Out
    </button>
  );
}

export default UserSignOut;
