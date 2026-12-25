import React from "react";
import Link from "next/link";
import Image from "next/image";
import StatusBadge from "@/components/ui/common/StatusBadge";
import { roleFilterOptions } from "@/data/appData";
import { users } from "@/data/mockData";
import { formatDate } from "@/lib/utils";

type AdminUsersPageProps = {
  searchParams: Promise<{ role?: string }>;
};

/* The role tabs are links, so the filter lives in the URL: ?role=operator */
async function AdminUsersPage(props: AdminUsersPageProps) {
  const { role = "" } = await props.searchParams;
  const list = role ? users.filter((user) => user.role === role) : users;

  return (
    <>
      <div className="mb-8">
        <h1 className="heading-2">Manage users</h1>
        <p className="text-muted">
          Every account on the platform. Verify operators so they can post
          batches.
        </p>
      </div>

      <div role="tablist" className="tabs tabs-border mb-6 overflow-x-auto">
        {roleFilterOptions.map((item) => (
          <Link
            key={item.value}
            role="tab"
            href={
              item.value
                ? `/dashboard/admin/users?role=${item.value}`
                : "/dashboard/admin/users"
            }
            className={`tab whitespace-nowrap ${role === item.value ? "tab-active font-semibold" : ""}`}
          >
            {item.label}
          </Link>
        ))}
      </div>

      <div className="overflow-x-auto rounded-box border border-base-300 bg-base-50">
        <table className="table">
          <thead>
            <tr>
              <th>User</th>
              <th>Email</th>
              <th>Role</th>
              <th>District</th>
              <th>Joined</th>
              <th>Verification</th>
              <th>Action</th>
            </tr>
          </thead>
          <tbody>
            {list.map((user) => (
              <tr key={user._id}>
                <td>
                  <div className="flex min-w-48 items-center gap-3">
                    <Image
                      src={user.image}
                      alt={user.name}
                      width={40}
                      height={40}
                      className="h-10 w-10 shrink-0 rounded-full object-cover"
                    />
                    <div>
                      <p className="font-medium">{user.name}</p>
                      {user.farmName && (
                        <p className="text-sm text-muted">{user.farmName}</p>
                      )}
                    </div>
                  </div>
                </td>
                <td className="whitespace-nowrap">{user.email}</td>
                <td>
                  <StatusBadge type="role" status={user.role} />
                </td>
                <td className="whitespace-nowrap">{user.district}</td>
                <td className="whitespace-nowrap">
                  {formatDate(user.createdAt)}
                </td>
                <td>
                  {user.role === "operator" ? (
                    <span
                      className={`badge badge-soft ${user.isVerified ? "badge-success" : "badge-warning"}`}
                    >
                      {user.isVerified ? "Verified" : "Not verified"}
                    </span>
                  ) : (
                    <span className="text-muted">-</span>
                  )}
                </td>
                <td>
                  {user.role === "operator" && (
                    <button
                      type="button"
                      className={`btn btn-xs ${user.isVerified ? "btn-outline" : "btn-primary"}`}
                    >
                      {user.isVerified ? "Unverify" : "Verify"}
                    </button>
                  )}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </>
  );
}

export default AdminUsersPage;
