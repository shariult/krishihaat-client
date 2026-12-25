import React from "react";
import Image from "next/image";
import FormEl from "@/components/ui/form/FormEl";
import FormGroup from "@/components/ui/form/FormGroup";
import StatusBadge from "@/components/ui/common/StatusBadge";
import { districts } from "@/data/appData";
import { dashboardUser } from "@/data/mockData";
import { formatDate } from "@/lib/utils";

function ProfilePage() {
  const user = dashboardUser;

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
          <Image
            src={user.image}
            alt={user.name}
            width={112}
            height={112}
            className="mx-auto mb-4 h-28 w-28 rounded-full object-cover ring-4 ring-primary/20"
          />
          <h2 className="heading-3">{user.name}</h2>
          <p className="mb-3 text-sm text-muted">{user.email}</p>
          <div className="mb-4 flex flex-wrap justify-center gap-2">
            <StatusBadge type="role" status={user.role} />
            {user.role === "operator" && (
              <span
                className={`badge badge-soft ${user.isVerified ? "badge-success" : "badge-warning"}`}
              >
                {user.isVerified ? "Verified" : "Awaiting verification"}
              </span>
            )}
          </div>
          <p className="text-sm text-muted">
            Joined {formatDate(user.createdAt)}
          </p>
        </div>

        {/* Form */}
        <FormEl className="grid gap-4 rounded-box border border-base-300 bg-base-50 p-6 sm:grid-cols-2 xl:col-span-2">
          <FormGroup labelText="Full name">
            <input
              type="text"
              name="name"
              className="input w-full"
              defaultValue={user.name}
            />
          </FormGroup>

          <FormGroup labelText="Profile photo">
            <input
              type="file"
              name="image"
              accept="image/*"
              className="file-input w-full"
            />
          </FormGroup>

          <FormGroup labelText="Email (cannot be changed)">
            <input
              type="email"
              className="input w-full"
              value={user.email}
              readOnly
              disabled
            />
          </FormGroup>

          <FormGroup labelText="Role (cannot be changed)">
            <input
              type="text"
              className="input w-full capitalize"
              value={user.role}
              readOnly
              disabled
            />
          </FormGroup>

          <FormGroup labelText="Phone">
            <input
              type="tel"
              name="phone"
              className="input w-full"
              defaultValue={user.phone}
            />
          </FormGroup>

          <FormGroup labelText="District">
            <select
              name="district"
              className="select w-full"
              defaultValue={user.district}
            >
              {districts.map((item) => (
                <option key={item} value={item}>
                  {item}
                </option>
              ))}
            </select>
          </FormGroup>

          {user.role === "operator" && (
            <FormGroup labelText="Farm / group name" className="sm:col-span-2">
              <input
                type="text"
                name="farmName"
                className="input w-full"
                defaultValue={user.farmName}
              />
            </FormGroup>
          )}

          <FormGroup
            labelText={
              user.role === "operator" ? "Farm address" : "Delivery address"
            }
            className="sm:col-span-2"
          >
            <textarea
              name="address"
              className="textarea w-full"
              rows={3}
              defaultValue={user.address}
            ></textarea>
          </FormGroup>

          <div className="flex justify-end sm:col-span-2">
            <button
              type="submit"
              className="btn border-0 bg-primary text-primary-content hover:bg-primary-hover"
            >
              Save changes
            </button>
          </div>
        </FormEl>
      </div>
    </>
  );
}

export default ProfilePage;
