import React from "react";
import Link from "next/link";
import Image from "next/image";
import {
  PiBasketBold,
  PiPencilSimpleBold,
  PiProhibitBold,
  PiTrashBold,
  PiUsersBold,
  PiXBold,
} from "react-icons/pi";
import FormEl from "@/components/ui/form/FormEl";
import FormGroup from "@/components/ui/form/FormGroup";
import StatusBadge from "@/components/ui/common/StatusBadge";
import { districts } from "@/data/appData";
import { operatorBatches } from "@/data/mockData";
import { formatDate, formatPrice } from "@/lib/utils";

function MyBatchesPage() {
  return (
    <>
      <div className="mb-8 flex flex-wrap items-end justify-between gap-4">
        <div>
          <h1 className="heading-2">My batches</h1>
          <p className="text-muted">
            Edit, update the status of, or cancel your harvest batches.
          </p>
        </div>
        <Link
          href="/dashboard/operator/add-batch"
          className="btn border-0 bg-primary text-primary-content hover:bg-primary-hover"
        >
          Add Batch
        </Link>
      </div>

      {operatorBatches.length > 0 ? (
        <div className="overflow-x-auto rounded-box border border-base-300 bg-base-50">
          <table className="table">
            <thead>
              <tr>
                <th>Batch</th>
                <th>Crop</th>
                <th>Harvest date</th>
                <th>Sold / total</th>
                <th>Price</th>
                <th>Status</th>
                <th>Update status</th>
                <th>Actions</th>
              </tr>
            </thead>
            <tbody>
              {operatorBatches.map((batch) => {
                const soldKg = batch.totalKg - batch.availableKg;
                const isOpen = batch.status === "open";

                return (
                  <tr key={batch._id}>
                    <td>
                      <div className="flex min-w-60 items-center gap-3">
                        <Image
                          src={batch.image}
                          alt={batch.title}
                          width={48}
                          height={48}
                          className="h-12 w-12 shrink-0 rounded-lg object-cover"
                        />
                        <span className="line-clamp-2 font-medium">
                          {batch.title}
                        </span>
                      </div>
                    </td>
                    <td className="whitespace-nowrap">{batch.cropName}</td>
                    <td className="whitespace-nowrap">
                      {formatDate(batch.harvestDate)}
                    </td>
                    <td className="whitespace-nowrap">
                      {soldKg.toLocaleString("en-IN")} /{" "}
                      {batch.totalKg.toLocaleString("en-IN")} kg
                    </td>
                    <td className="whitespace-nowrap">
                      {formatPrice(batch.pricePerKg)} /kg
                    </td>
                    <td>
                      <StatusBadge type="batch" status={batch.status} />
                    </td>
                    <td>
                      {batch.status === "open" && (
                        <button type="button" className="btn btn-outline btn-xs">
                          Mark Dispatched
                        </button>
                      )}
                      {batch.status === "dispatched" && (
                        <button type="button" className="btn btn-outline btn-xs">
                          Mark Delivered
                        </button>
                      )}
                      {(batch.status === "delivered" ||
                        batch.status === "cancelled") && (
                        <span className="text-sm text-muted">Final</span>
                      )}
                    </td>
                    <td>
                      <div className="flex gap-1">
                        <Link
                          href={`/dashboard/operator/my-batches/${batch._id}`}
                          title="View orders"
                          aria-label="View orders"
                          className="btn btn-ghost btn-square btn-sm"
                        >
                          <PiUsersBold className="text-lg" />
                        </Link>
                        <label
                          htmlFor={`edit-${batch._id}`}
                          title="Edit batch"
                          aria-label="Edit batch"
                          className={`btn btn-ghost btn-square btn-sm ${isOpen ? "" : "btn-disabled"}`}
                        >
                          <PiPencilSimpleBold className="text-lg" />
                        </label>
                        <label
                          htmlFor={`cancel-${batch._id}`}
                          title="Cancel batch"
                          aria-label="Cancel batch"
                          className={`btn btn-ghost btn-square btn-sm text-warning ${isOpen ? "" : "btn-disabled"}`}
                        >
                          <PiProhibitBold className="text-lg" />
                        </label>
                        <label
                          htmlFor={`delete-${batch._id}`}
                          title="Delete batch"
                          aria-label="Delete batch"
                          className={`btn btn-ghost btn-square btn-sm text-error ${soldKg === 0 ? "" : "btn-disabled"}`}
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
            <PiBasketBold className="text-3xl" />
          </span>
          <h2 className="heading-3 mb-2">No batches yet</h2>
          <p className="mb-6 max-w-[40ch] text-muted">
            Create your first harvest batch and start taking pre-orders.
          </p>
          <Link
            href="/dashboard/operator/add-batch"
            className="btn border-0 bg-primary text-primary-content hover:bg-primary-hover"
          >
            Add Batch
          </Link>
        </div>
      )}

      {/* Modals: one edit, cancel and delete modal per batch (no-JS checkbox modals) */}
      {operatorBatches.map((batch) => {
        const soldKg = batch.totalKg - batch.availableKg;

        return (
          <div key={batch._id}>
            {/* Edit */}
            <input
              type="checkbox"
              id={`edit-${batch._id}`}
              className="modal-toggle"
            />
            <div className="modal modal-bottom sm:modal-middle" role="dialog">
              <div className="modal-box max-w-2xl">
                <label
                  htmlFor={`edit-${batch._id}`}
                  aria-label="Close"
                  className="btn btn-ghost btn-sm btn-circle absolute top-3 right-3"
                >
                  <PiXBold className="text-lg" />
                </label>
                <h2 className="heading-3 mb-1">Edit batch</h2>
                <p className="mb-6 text-sm text-muted">
                  You can edit a batch only while it is open. Total kg cannot go
                  below the {soldKg} kg already sold.
                </p>

                <FormEl className="grid gap-4 sm:grid-cols-2">
                  <FormGroup labelText="Crop (cannot be changed)">
                    <input
                      type="text"
                      className="input w-full"
                      value={batch.cropName}
                      readOnly
                      disabled
                    />
                  </FormGroup>
                  <FormGroup labelText="District">
                    <select
                      name="district"
                      className="select w-full"
                      defaultValue={batch.district}
                    >
                      {districts.map((item) => (
                        <option key={item} value={item}>
                          {item}
                        </option>
                      ))}
                    </select>
                  </FormGroup>
                  <FormGroup labelText="Title" className="sm:col-span-2">
                    <input
                      type="text"
                      name="title"
                      className="input w-full"
                      defaultValue={batch.title}
                    />
                  </FormGroup>
                  <FormGroup labelText="Description" className="sm:col-span-2">
                    <textarea
                      name="description"
                      className="textarea w-full"
                      rows={4}
                      defaultValue={batch.description}
                    ></textarea>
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
                  <FormGroup labelText="Harvest date">
                    <input
                      type="date"
                      name="harvestDate"
                      className="input w-full"
                      defaultValue={batch.harvestDate}
                    />
                  </FormGroup>
                  <FormGroup labelText="Total kg">
                    <input
                      type="number"
                      name="totalKg"
                      className="input w-full"
                      min={Math.max(1, soldKg)}
                      step={1}
                      defaultValue={batch.totalKg}
                    />
                  </FormGroup>
                  <FormGroup labelText="Price per kg (BDT)">
                    <input
                      type="number"
                      name="pricePerKg"
                      className="input w-full"
                      min={1}
                      defaultValue={batch.pricePerKg}
                    />
                  </FormGroup>
                  <FormGroup labelText="Minimum order (kg)">
                    <input
                      type="number"
                      name="minOrderKg"
                      className="input w-full"
                      min={1}
                      step={1}
                      defaultValue={batch.minOrderKg}
                    />
                  </FormGroup>
                  <FormGroup
                    labelText="Delivery charge (BDT)"
                    className="sm:col-span-2"
                  >
                    <input
                      type="number"
                      name="deliveryCharge"
                      className="input w-full"
                      min={1}
                      defaultValue={batch.deliveryCharge}
                    />
                  </FormGroup>

                  <div className="flex flex-wrap justify-end gap-3 sm:col-span-2">
                    <label htmlFor={`edit-${batch._id}`} className="btn btn-ghost">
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
              <label className="modal-backdrop" htmlFor={`edit-${batch._id}`}>
                Close
              </label>
            </div>

            {/* Cancel batch */}
            <input
              type="checkbox"
              id={`cancel-${batch._id}`}
              className="modal-toggle"
            />
            <div className="modal modal-bottom sm:modal-middle" role="dialog">
              <div className="modal-box">
                <h2 className="heading-3 mb-2">Cancel this batch?</h2>
                <p className="mb-2 font-medium">{batch.title}</p>
                <p className="mb-6 text-muted">
                  Use this when the harvest fails. All paid orders for this
                  batch will become <strong>Refund Pending</strong>. This cannot
                  be undone.
                </p>
                <div className="modal-action">
                  <label htmlFor={`cancel-${batch._id}`} className="btn btn-ghost">
                    Keep batch
                  </label>
                  <button type="button" className="btn btn-error">
                    Cancel batch
                  </button>
                </div>
              </div>
              <label className="modal-backdrop" htmlFor={`cancel-${batch._id}`}>
                Close
              </label>
            </div>

            {/* Delete batch */}
            <input
              type="checkbox"
              id={`delete-${batch._id}`}
              className="modal-toggle"
            />
            <div className="modal modal-bottom sm:modal-middle" role="dialog">
              <div className="modal-box">
                <h2 className="heading-3 mb-2">Delete this batch?</h2>
                <p className="mb-2 font-medium">{batch.title}</p>
                <p className="mb-6 text-muted">
                  The batch will be removed for good. You can only delete a batch
                  that has no confirmed orders.
                </p>
                <div className="modal-action">
                  <label htmlFor={`delete-${batch._id}`} className="btn btn-ghost">
                    Keep batch
                  </label>
                  <button type="button" className="btn btn-error">
                    Delete batch
                  </button>
                </div>
              </div>
              <label className="modal-backdrop" htmlFor={`delete-${batch._id}`}>
                Close
              </label>
            </div>
          </div>
        );
      })}
    </>
  );
}

export default MyBatchesPage;
