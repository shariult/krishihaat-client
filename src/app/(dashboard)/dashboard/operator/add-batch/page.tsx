import React from "react";
import { PiLockKeyBold } from "react-icons/pi";
import FormEl from "@/components/ui/form/FormEl";
import FormGroup from "@/components/ui/form/FormGroup";
import { districts } from "@/data/appData";
import { crops, dashboardUser } from "@/data/mockData";

const activeCrops = crops.filter((crop) => crop.isActive);
const isVerified = Boolean(dashboardUser.isVerified);

/* Harvest date must be in the future: this is "tomorrow" for the static preview */
const earliestHarvestDate = "2026-12-20";

function AddBatchPage() {
  return (
    <>
      <div className="mb-8">
        <h1 className="heading-2">Add a batch</h1>
        <p className="text-muted">
          Offer an upcoming harvest. Buyers can pre-order it until the harvest
          date.
        </p>
      </div>

      {!isVerified && (
        <div role="alert" className="alert alert-warning alert-soft mb-8">
          <PiLockKeyBold className="text-xl" />
          <span>
            This page is locked until an admin verifies your account. You can
            create batches after you are verified.
          </span>
        </div>
      )}

      <FormEl className="rounded-box border border-base-300 bg-base-50 p-6">
        <fieldset disabled={!isVerified} className="grid gap-4 md:grid-cols-2">
          <FormGroup labelText="Crop">
            <select name="cropId" className="select w-full" defaultValue="">
              <option value="" disabled>
                Select an active crop
              </option>
              {activeCrops.map((crop) => (
                <option key={crop._id} value={crop._id}>
                  {crop.name} ({crop.category})
                </option>
              ))}
            </select>
          </FormGroup>

          <FormGroup labelText="District">
            <select name="district" className="select w-full" defaultValue="">
              <option value="" disabled>
                Where is it grown?
              </option>
              {districts.map((item) => (
                <option key={item} value={item}>
                  {item}
                </option>
              ))}
            </select>
          </FormGroup>

          <FormGroup labelText="Title" className="md:col-span-2">
            <input
              type="text"
              name="title"
              className="input w-full"
              placeholder="e.g. Rajshahi Himsagar Mango, early harvest"
            />
          </FormGroup>

          <FormGroup labelText="Description" className="md:col-span-2">
            <textarea
              name="description"
              className="textarea w-full"
              rows={4}
              placeholder="Tell buyers about the farm, quality and packing"
            ></textarea>
          </FormGroup>

          <FormGroup labelText="Batch image" className="md:col-span-2">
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
              min={earliestHarvestDate}
            />
          </FormGroup>

          <FormGroup labelText="Total kg">
            <input
              type="number"
              name="totalKg"
              className="input w-full"
              min={1}
              step={1}
              placeholder="e.g. 2000"
            />
          </FormGroup>

          <FormGroup labelText="Price per kg (BDT)">
            <input
              type="number"
              name="pricePerKg"
              className="input w-full"
              min={1}
              placeholder="e.g. 120"
            />
          </FormGroup>

          <FormGroup labelText="Minimum order (kg)">
            <input
              type="number"
              name="minOrderKg"
              className="input w-full"
              min={1}
              step={1}
              placeholder="e.g. 5"
            />
          </FormGroup>

          <FormGroup labelText="Delivery charge (BDT)">
            <input
              type="number"
              name="deliveryCharge"
              className="input w-full"
              min={1}
              placeholder="e.g. 150"
            />
          </FormGroup>

          <div className="hidden md:block"></div>

          <FormGroup labelText="Operator name">
            <input
              type="text"
              className="input w-full"
              value={dashboardUser.name}
              readOnly
            />
          </FormGroup>

          <FormGroup labelText="Operator email">
            <input
              type="email"
              className="input w-full"
              value={dashboardUser.email}
              readOnly
            />
          </FormGroup>

          <FormGroup labelText="Farm / group name" className="md:col-span-2">
            <input
              type="text"
              className="input w-full"
              value={dashboardUser.farmName ?? ""}
              readOnly
            />
          </FormGroup>

          <div className="flex justify-end md:col-span-2">
            <button
              type="submit"
              className="btn border-0 bg-primary text-primary-content hover:bg-primary-hover"
            >
              Create batch
            </button>
          </div>
        </fieldset>
      </FormEl>
    </>
  );
}

export default AddBatchPage;
