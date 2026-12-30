import React from "react";
import Image from "next/image";
import StatusBadge from "@/components/ui/common/StatusBadge";
import ProfileForm from "@/components/layout/dashboard/ProfileForm";
import UserDemoImg from "@/components/ui/user/UserDemoImg";
import { getCurrentUser } from "@/lib/authActions";
import { redirect } from "next/navigation";
import { formatDate } from "@/lib/utils";

async function ProfilePage() {
  const session = await getCurrentUser();
  if (!session) redirect("/signin?toast=auth");
  const user = session.user;

  return (
    <>
      <div className="mb-8">
        <h1 className="heading-2">My profile</h1>
        <p className="text-muted">
          Update your details. Your name and photo change everywhere right away.
        </p>
      </div>

      <div className="grid gap-8 xl:grid-cols-3">
        {/* Summary */}
        <div className="h-fit rounded-box border border-base-300 bg-base-50 p-6 text-center">
          {user.image ? (
            <Image
              src={user.image}
              alt={user.name}
              width={112}
              height={112}
              className="mx-auto mb-4 h-28 w-28 rounded-full object-cover ring-4 ring-primary/20"
            />
          ) : (
            <UserDemoImg
              name={user.name}
              className="mx-auto mb-4 h-28 w-28 text-4xl"
            />
          )}
          <h2 className="heading-3">{user.name}</h2>
          <p className="mb-3 text-sm text-muted">{user.email}</p>
          <div className="mb-4 flex flex-wrap justify-center gap-2">
            <StatusBadge type="role" status={user.role as string} />
            {user.role === "operator" && (
              <span
                className={`badge badge-soft ${user.isVerified ? "badge-success" : "badge-warning"}`}
              >
                {user.isVerified ? "Verified" : "Awaiting verification"}
              </span>
            )}
          </div>
          <p className="text-sm text-muted">
            Joined {formatDate(user.createdAt.toISOString())}
          </p>
        </div>

        <ProfileForm user={user} />
      </div>
    </>
  );
}

export default ProfilePage;
