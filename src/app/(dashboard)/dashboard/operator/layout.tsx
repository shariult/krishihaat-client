import { PiWarningCircleBold } from "react-icons/pi";
import requireRole from "@/lib/requireRole";

async function OperatorLayout({ children }: LayoutProps<"/">) {
  const user = await requireRole("operator");

  return (
    <>
      {!user.isVerified && (
        <div role="alert" className="alert alert-warning mb-6">
          <PiWarningCircleBold className="text-xl" />
          <span>
            Your account is waiting for admin verification. You can create
            batches after you are verified.
          </span>
        </div>
      )}
      {children}
    </>
  );
}

export default OperatorLayout;
