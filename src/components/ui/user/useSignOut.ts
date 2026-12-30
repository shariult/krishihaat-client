"use client";

import { useRouter } from "next/navigation";
import toast from "react-hot-toast";
import authClient from "@/lib/authClient";

function useSignOut() {
  const router = useRouter();

  async function signOut() {
    const { error } = await authClient.signOut();
    if (error) {
      toast.error(error.message ?? "Something went wrong!");
      return;
    }

    toast.success("Signed out!");
    router.push("/");
    router.refresh();
  }

  return signOut;
}

export default useSignOut;
