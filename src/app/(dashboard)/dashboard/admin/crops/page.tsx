import React from "react";
import Image from "next/image";
import {
  PiPencilSimpleBold,
  PiPlantBold,
  PiPlusBold,
  PiTrashBold,
  PiXBold,
} from "react-icons/pi";
import FormEl from "@/components/ui/form/FormEl";
import FormGroup from "@/components/ui/form/FormGroup";
import { cropCategories } from "@/data/appData";
import { batches, crops } from "@/data/mockData";

/* A crop used by any batch cannot be deleted, only made inactive */
const usedCropIds = batches.map((batch) => batch.cropId);

function AdminCropsPage() {
  return (
    <>
      <div className="mb-8 flex flex-wrap items-end justify-between gap-4">
        <div>
          <h1 className="heading-2">Manage crops</h1>
          <p className="text-muted">
            The master list that operators create batches from.
          </p>
        </div>
        <label
          htmlFor="add-crop"
          className="btn border-0 bg-primary text-primary-content hover:bg-primary-hover"
        >
          <PiPlusBold />
          Add Crop
        </label>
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
                <th>Activate</th>
                <th>Actions</th>
              </tr>
            </thead>
            <tbody>
              {crops.map((crop) => {
                const isUsed = usedCropIds.includes(crop._id);
                return (
                  <tr key={crop._id}>
                    <td>
                      <div className="flex min-w-48 items-center gap-3">
                        <Image
                          src={crop.image}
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
                      <button type="button" className="btn btn-outline btn-xs">
                        {crop.isActive ? "Deactivate" : "Activate"}
                      </button>
                    </td>
                    <td>
                      <div className="flex gap-1">
                        <label
                          htmlFor={`edit-crop-${crop._id}`}
                          title="Edit crop"
                          aria-label="Edit crop"
                          className="btn btn-ghost btn-square btn-sm"
                        >
                          <PiPencilSimpleBold className="text-lg" />
                        </label>
                        <label
                          htmlFor={`delete-crop-${crop._id}`}
                          title={
                            isUsed
                              ? "Used by a batch, deactivate it instead"
                              : "Delete crop"
                          }
                          aria-label="Delete crop"
                          className={`btn btn-ghost btn-square btn-sm text-error ${isUsed ? "btn-disabled" : ""}`}
                        >
                          <PiTrashBold className="text-lg" />
                        </label>
                      </div>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      ) : (
        <div className="flex flex-col items-center rounded-box border border-dashed border-base-300 bg-base-50 px-6 py-16 text-center">
          <span className="mb-4 grid h-14 w-14 place-items-center rounded-full bg-primary/10 text-primary">
            <PiPlantBold className="text-3xl" />
          </span>
          <h2 className="heading-3 mb-2">No crops yet</h2>
          <p className="max-w-[40ch] text-muted">
            Add the first crop so operators can start creating batches.
          </p>
        </div>
      )}

      {/* Add crop modal */}
      <input type="checkbox" id="add-crop" className="modal-toggle" />
      <div className="modal modal-bottom sm:modal-middle" role="dialog">
        <div className="modal-box max-w-xl">
          <label
            htmlFor="add-crop"
            aria-label="Close"
            className="btn btn-ghost btn-sm btn-circle absolute top-3 right-3"
          >
            <PiXBold className="text-lg" />
          </label>
          <h2 className="heading-3 mb-6">Add a crop</h2>

          <FormEl className="grid gap-4 sm:grid-cols-2">
            <FormGroup labelText="Name" className="sm:col-span-2">
              <input
                type="text"
                name="name"
                className="input w-full"
                placeholder="e.g. Himsagar Mango"
              />
            </FormGroup>
            <FormGroup labelText="Category">
              <select name="category" className="select w-full" defaultValue="">
                <option value="" disabled>
                  Select a category
                </option>
                {cropCategories.map((item) => (
                  <option key={item.id} value={item.title}>
                    {item.title}
                  </option>
                ))}
              </select>
            </FormGroup>
            <FormGroup labelText="Season">
              <input
                type="text"
                name="season"
                className="input w-full"
                placeholder="e.g. May to July"
              />
            </FormGroup>
            <FormGroup labelText="Image" className="sm:col-span-2">
              <input
                type="file"
                name="image"
                accept="image/*"
                className="file-input w-full"
              />
            </FormGroup>
            <FormGroup labelText="Description" className="sm:col-span-2">
              <textarea
                name="description"
                className="textarea w-full"
                rows={3}
                placeholder="A short description"
              ></textarea>
            </FormGroup>
            <div className="flex flex-wrap justify-end gap-3 sm:col-span-2">
              <label htmlFor="add-crop" className="btn btn-ghost">
                Cancel
              </label>
              <button
                type="submit"
                className="btn border-0 bg-primary text-primary-content hover:bg-primary-hover"
              >
                Add crop
              </button>
            </div>
          </FormEl>
        </div>
        <label className="modal-backdrop" htmlFor="add-crop">
          Close
        </label>
      </div>

      {/* Edit and delete modals: one pair per crop */}
      {crops.map((crop) => (
        <div key={crop._id}>
          <input
            type="checkbox"
            id={`edit-crop-${crop._id}`}
            className="modal-toggle"
          />
          <div className="modal modal-bottom sm:modal-middle" role="dialog">
            <div className="modal-box max-w-xl">
              <label
                htmlFor={`edit-crop-${crop._id}`}
                aria-label="Close"
                className="btn btn-ghost btn-sm btn-circle absolute top-3 right-3"
              >
                <PiXBold className="text-lg" />
              </label>
              <h2 className="heading-3 mb-6">Edit crop</h2>

              <FormEl className="grid gap-4 sm:grid-cols-2">
                <FormGroup labelText="Name" className="sm:col-span-2">
                  <input
                    type="text"
                    name="name"
                    className="input w-full"
                    defaultValue={crop.name}
                  />
                </FormGroup>
                <FormGroup labelText="Category">
                  <select
                    name="category"
                    className="select w-full"
                    defaultValue={crop.category}
                  >
                    {cropCategories.map((item) => (
                      <option key={item.id} value={item.title}>
                        {item.title}
                      </option>
                    ))}
                  </select>
                </FormGroup>
                <FormGroup labelText="Season">
                  <input
                    type="text"
                    name="season"
                    className="input w-full"
                    defaultValue={crop.season}
                  />
                </FormGroup>
                <FormGroup
                  labelText="Replace image (optional)"
                  className="sm:col-span-2"
                >
                  <input
                    type="file"
                    name="image"
                    accept="image/*"
                    className="file-input w-full"
                  />
                </FormGroup>
                <FormGroup labelText="Description" className="sm:col-span-2">
                  <textarea
                    name="description"
                    className="textarea w-full"
                    rows={3}
                    defaultValue={crop.description}
                  ></textarea>
                </FormGroup>
                <div className="flex flex-wrap justify-end gap-3 sm:col-span-2">
                  <label
                    htmlFor={`edit-crop-${crop._id}`}
                    className="btn btn-ghost"
                  >
                    Cancel
                  </label>
                  <button
                    type="submit"
                    className="btn border-0 bg-primary text-primary-content hover:bg-primary-hover"
                  >
                    Save changes
                  </button>
                </div>
              </FormEl>
            </div>
            <label
              className="modal-backdrop"
              htmlFor={`edit-crop-${crop._id}`}
            >
              Close
            </label>
          </div>

          <input
            type="checkbox"
            id={`delete-crop-${crop._id}`}
            className="modal-toggle"
          />
          <div className="modal modal-bottom sm:modal-middle" role="dialog">
            <div className="modal-box">
              <h2 className="heading-3 mb-2">Delete this crop?</h2>
              <p className="mb-2 font-medium">{crop.name}</p>
              <p className="mb-6 text-muted">
                The crop will be removed for good. A crop that is used by a
                batch cannot be deleted. Deactivate it instead.
              </p>
              <div className="modal-action">
                <label
                  htmlFor={`delete-crop-${crop._id}`}
                  className="btn btn-ghost"
                >
                  Keep crop
                </label>
                <button type="button" className="btn btn-error">
                  Delete crop
                </button>
              </div>
            </div>
            <label
              className="modal-backdrop"
              htmlFor={`delete-crop-${crop._id}`}
            >
              Close
            </label>
          </div>
        </div>
      ))}
    </>
  );
}

export default AdminCropsPage;
