import React, { ComponentPropsWithoutRef } from "react";
import { PiXBold } from "react-icons/pi";
import FormEl from "@/components/ui/form/FormEl";
import FormGroup from "@/components/ui/form/FormGroup";
import { districts } from "@/data/appData";
import { formatPrice } from "@/lib/utils";
import type { AuthUser } from "@/lib/authClient";
import { TPublicBatch } from "@/types";

type BatchOrderModalProps = {
  batch: TPublicBatch;
  user: AuthUser;
  className?: string;
} & ComponentPropsWithoutRef<"div">;

/*
 * Opens with <label htmlFor="order-modal"> and closes with the backdrop or the
 * X button. The checkbox is DaisyUI's no-JavaScript modal toggle.
 * The price summary shows the minimum order as an example for now.
 */
function BatchOrderModal(props: BatchOrderModalProps) {
  const { batch, user, className, ...rest } = props;
  const sampleTotal = batch.minOrderKg * batch.pricePerKg + batch.deliveryCharge;

  return (
    <div className={className} {...rest}>
      <input type="checkbox" id="order-modal" className="modal-toggle" />
      <div className="modal modal-bottom sm:modal-middle" role="dialog">
        <div className="modal-box max-w-xl">
          <label
            htmlFor="order-modal"
            aria-label="Close"
            className="btn btn-ghost btn-sm btn-circle absolute top-3 right-3"
          >
            <PiXBold className="text-lg" />
          </label>

          <h2 className="heading-3 mb-1">Pre-order this batch</h2>
          <p className="mb-6 text-sm text-muted">{batch.title}</p>

          <FormEl className="grid gap-4 sm:grid-cols-2">
            <FormGroup labelText="Name">
              <input
                type="text"
                className="input w-full"
                value={user.name}
                readOnly
              />
            </FormGroup>
            <FormGroup labelText="Email">
              <input
                type="email"
                className="input w-full"
                value={user.email}
                readOnly
              />
            </FormGroup>

            <FormGroup labelText="Phone">
              <input
                type="tel"
                name="buyerPhone"
                className="input w-full"
                placeholder="01XXXXXXXXX"
                defaultValue={user.phone ?? ""}
              />
            </FormGroup>
            <FormGroup labelText="Delivery district">
              <select
                name="deliveryDistrict"
                className="select w-full"
                defaultValue={user.district ?? ""}
              >
                {districts.map((item) => (
                  <option key={item} value={item}>
                    {item}
                  </option>
                ))}
              </select>
            </FormGroup>

            <FormGroup labelText="Delivery address" className="sm:col-span-2">
              <textarea
                name="deliveryAddress"
                className="textarea w-full"
                rows={2}
                placeholder="House, road, area"
                defaultValue={user.address ?? ""}
              ></textarea>
            </FormGroup>

            <FormGroup
              labelText={`Quantity (kg), minimum ${batch.minOrderKg} kg`}
              className="sm:col-span-2"
            >
              <input
                type="number"
                name="quantityKg"
                className="input w-full"
                min={batch.minOrderKg}
                max={batch.availableKg}
                step={1}
                defaultValue={batch.minOrderKg}
              />
            </FormGroup>

            <div className="rounded-box bg-base-200 p-4 sm:col-span-2">
              <p className="mb-2 text-sm font-medium">Price summary</p>
              <dl className="space-y-1 text-sm">
                <div className="flex justify-between">
                  <dt className="text-muted">
                    {batch.minOrderKg} kg &times; {formatPrice(batch.pricePerKg)}
                  </dt>
                  <dd>{formatPrice(batch.minOrderKg * batch.pricePerKg)}</dd>
                </div>
                <div className="flex justify-between">
                  <dt className="text-muted">Delivery charge</dt>
                  <dd>{formatPrice(batch.deliveryCharge)}</dd>
                </div>
                <div className="flex justify-between border-t border-base-300 pt-2 text-base font-semibold">
                  <dt>Total</dt>
                  <dd>{formatPrice(sampleTotal)}</dd>
                </div>
              </dl>
            </div>

            <div className="flex flex-wrap justify-end gap-3 sm:col-span-2">
              <label htmlFor="order-modal" className="btn btn-ghost">
                Cancel
              </label>
              <button
                type="submit"
                className="btn border-0 bg-primary text-primary-content hover:bg-primary-hover"
              >
                Pay with SSLCommerz
              </button>
            </div>
          </FormEl>
        </div>
        <label className="modal-backdrop" htmlFor="order-modal">
          Close
        </label>
      </div>
    </div>
  );
}

export default BatchOrderModal;
