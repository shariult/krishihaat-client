import requireRole from "@/lib/requireRole";

async function UserLayout({ children }: LayoutProps<"/">) {
  await requireRole("user");

  return children;
}

export default UserLayout;
