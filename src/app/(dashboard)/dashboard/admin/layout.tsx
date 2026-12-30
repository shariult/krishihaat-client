import requireRole from "@/lib/requireRole";

async function AdminLayout({ children }: LayoutProps<"/">) {
  await requireRole("admin");

  return children;
}

export default AdminLayout;
