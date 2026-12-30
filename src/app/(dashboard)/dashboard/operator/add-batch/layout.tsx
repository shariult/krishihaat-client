import { redirect } from "next/navigation";
import requireRole from "@/lib/requireRole";

async function AddBatchLayout({ children }: LayoutProps<"/">) {
  const user = await requireRole("operator");
  if (!user.isVerified) redirect("/dashboard/operator");

  return children;
}

export default AddBatchLayout;
