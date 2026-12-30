import React from "react";
import Image from "next/image";
import { PiPlusBold } from "react-icons/pi";
import placeholder from "@/assets/img/placeholder.svg";
import EmptyData from "@/components/ui/common/EmptyData";
import { listCropsAdminAction } from "@/lib/adminActions";
import CropActions from "./_components/CropActions";
import CropFormButton from "./_components/CropFormButton";

async function AdminCropsPage() {
  const res = await listCropsAdminAction();
  if (!res.isSuccess) {
    return <EmptyData message={res.error.message} isError hideBtn />;
  }
  const crops = res.data;

  return (
    <>
      <div className="mb-8 flex flex-wrap items-end justify-between gap-4">
        <div>
          <h1 className="heading-2">Manage crops</h1>
          <p className="text-muted">
            The master list that operators create batches from.
          </p>
        </div>
        <CropFormButton
          title="Add a crop"
          triggerClassName="btn border-0 bg-primary text-primary-content hover:bg-primary-hover"
          triggerLabel={
            <>
              <PiPlusBold />
              Add Crop
            </>
          }
        />
      </div>

      {crops.length > 0 ? (
        <div className="overflow-x-auto rounded-box border border-base-300 bg-base-50">
          <table className="table">
            <thead>
              <tr>
                <th>Crop</th>
                <th>Category</th>
                <th>Season</th>
                <th>Status</th>
                <th>Actions</th>
              </tr>
            </thead>
            <tbody>
              {crops.map((crop) => (
                <tr key={crop._id}>
                  <td>
                    <div className="flex min-w-48 items-center gap-3">
                      <Image
                        src={crop.image || placeholder}
                        alt={crop.name}
                        width={48}
                        height={48}
                        className="h-12 w-12 shrink-0 rounded-lg object-cover"
                      />
                      <span className="font-medium">{crop.name}</span>
                    </div>
                  </td>
                  <td className="whitespace-nowrap">{crop.category}</td>
                  <td className="whitespace-nowrap">{crop.season}</td>
                  <td>
                    <span
                      className={`badge badge-soft ${crop.isActive ? "badge-success" : "badge-neutral"}`}
                    >
                      {crop.isActive ? "Active" : "Inactive"}
                    </span>
                  </td>
                  <td>
                    <CropActions crop={crop} />
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      ) : (
        <EmptyData message="No crops yet. Add the first one!" hideBtn />
      )}
    </>
  );
}

export default AdminCropsPage;
