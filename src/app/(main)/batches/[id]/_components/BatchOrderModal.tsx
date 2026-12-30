"use client";

import React, { useState } from "react";
import { useRouter } from "next/navigation";
import toast from "react-hot-toast";
import FormGroup from "@/components/ui/form/FormGroup";
import Modal from "@/components/ui/common/Modal";
import { districts } from "@/data/appData";
import type { AuthUser } from "@/lib/authClient";
import { createOrderAction } from "@/lib/orderActions";
import { formatPrice, isValidStr } from "@/lib/utils";
import type { TPublicBatch } from "@/types";

type BatchOrderModalProps = {
  batch: TPublicBatch;
  user: AuthUser;
};

type OrderFormErrors = {
  buyerPhone?: string;
  deliveryDistrict?: string;
  deliveryAddress?: string;
  quantityKg?: string;
};

/* The Pre-order button and its order form */
function BatchOrderModal({ batch, user }: BatchOrderModalProps) {
  const router = useRouter();
  const [isOpen, setIsOpen] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [errors, setErrors] = useState<OrderFormErrors>({});
  const [formValues, setFormValues] = useState({
    buyerPhone: user.phone ?? "",
    deliveryDistrict: user.district ?? "",
    deliveryAddress: user.address ?? "",
    quantityKg: String(batch.minOrderKg),
  });

  // live price summary; the server calculates the real total again
  const quantity = Number(formValues.quantityKg) || 0;
  const subtotal = quantity * batch.pricePerKg;
  const total = quantity > 0 ? subtotal + batch.deliveryCharge : 0;

  function handleInputChange(
    e: React.ChangeEvent<
      HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement
    >,
  ) {
    const { name, value } = e.target;
    setFormValues((prev) => ({ ...prev, [name]: value }));
  }

  function getQuantityError() {
    if (!Number.isInteger(quantity)) return "Enter a whole number";
    if (quantity < batch.minOrderKg) {
      return `Minimum order is ${batch.minOrderKg} kg`;
    }
    if (quantity > batch.availableKg) {
      return `Only ${batch.availableKg} kg is available`;
    }
  }

  async function handleSubmit(e: React.SubmitEvent<HTMLFormElement>) {
    e.preventDefault();

    const buyerPhone = formValues.buyerPhone.trim();
    const deliveryAddress = formValues.deliveryAddress.trim();

    const validationErrors: OrderFormErrors = {
      buyerPhone: isValidStr(buyerPhone, 11)
        ? undefined
        : "Enter a valid phone number, e.g. 01XXXXXXXXX",
      deliveryDistrict: formValues.deliveryDistrict
        ? undefined
        : "Select a district",
      deliveryAddress: deliveryAddress
        ? undefined
        : "Enter the delivery address",
      quantityKg: getQuantityError(),
    };
    setErrors(validationErrors);
    if (Object.values(validationErrors).some(Boolean)) return;

    setIsLoading(true);
    const res = await createOrderAction({
      batchId: batch._id,
      buyerPhone,
      deliveryAddress,
      deliveryDistrict: formValues.deliveryDistrict,
      quantityKg: quantity,
    });
    setIsLoading(false);

    if (!res.isSuccess) {
      toast.error(res.error.message);
      router.refresh(); // the batch may have changed
      return;
    }

    toast.success("Order placed! Payment is pending.");
    setIsOpen(false);
    router.push("/dashboard/user/orders");
  }

  return (
    <>
      <button
        type="button"
        className="btn btn-block border-0 bg-primary text-primary-content hover:bg-primary-hover"
        onClick={() => setIsOpen(true)}
      >
        Pre-order Now
      </button>

      {isOpen && (
        <Modal onClose={() => !isLoading && setIsOpen(false)}>
          <h2 className="heading-3 mb-1">Pre-order this batch</h2>
          <p className="mb-6 text-sm text-muted">{batch.title}</p>

          <form
            className="grid gap-4 text-left sm:grid-cols-2"
            onSubmit={handleSubmit}
            noValidate
          >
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

            <FormGroup labelText="Phone" errorText={errors.buyerPhone}>
              <input
                type="tel"
                name="buyerPhone"
                className="input w-full"
                placeholder="01XXXXXXXXX"
                value={formValues.buyerPhone}
                onChange={handleInputChange}
                disabled={isLoading}
              />
            </FormGroup>
            <FormGroup
              labelText="Delivery district"
              errorText={errors.deliveryDistrict}
            >
              <select
                name="deliveryDistrict"
                className="select w-full"
                value={formValues.deliveryDistrict}
                onChange={handleInputChange}
                disabled={isLoading}
              >
                <option value="" disabled>
                  Select your district
                </option>
                {districts.map((item) => (
                  <option key={item} value={item}>
                    {item}
                  </option>
                ))}
              </select>
            </FormGroup>

            <FormGroup
              labelText="Delivery address"
              errorText={errors.deliveryAddress}
              className="sm:col-span-2"
            >
              <textarea
                name="deliveryAddress"
                className="textarea w-full"
                rows={2}
                placeholder="House, road, area"
                value={formValues.deliveryAddress}
                onChange={handleInputChange}
                disabled={isLoading}
              ></textarea>
            </FormGroup>

            <FormGroup
              labelText={`Quantity (kg), minimum ${batch.minOrderKg} kg`}
              errorText={errors.quantityKg}
              className="sm:col-span-2"
            >
              <input
                type="number"
                name="quantityKg"
                className="input w-full"
                min={batch.minOrderKg}
                max={batch.availableKg}
                step={1}
                value={formValues.quantityKg}
                onChange={handleInputChange}
                disabled={isLoading}
              />
            </FormGroup>

            <div className="rounded-box bg-base-200 p-4 sm:col-span-2">
              <p className="mb-2 text-sm font-medium">Price summary</p>
              <dl className="space-y-1 text-sm">
                <div className="flex justify-between">
                  <dt className="text-muted">
                    {quantity} kg &times; {formatPrice(batch.pricePerKg)}
                  </dt>
                  <dd>{formatPrice(subtotal)}</dd>
                </div>
                <div className="flex justify-between">
                  <dt className="text-muted">Delivery charge</dt>
                  <dd>{formatPrice(batch.deliveryCharge)}</dd>
                </div>
                <div className="flex justify-between border-t border-base-300 pt-2 text-base font-semibold">
                  <dt>Total</dt>
                  <dd>{formatPrice(total)}</dd>
                </div>
              </dl>
            </div>

            <div className="flex flex-wrap justify-end gap-3 sm:col-span-2">
              <button
                type="button"
                className="btn btn-ghost"
                onClick={() => setIsOpen(false)}
                disabled={isLoading}
              >
                Cancel
              </button>
              <button
                type="submit"
                className="btn border-0 bg-primary text-primary-content hover:bg-primary-hover"
                disabled={isLoading}
              >
                {isLoading && (
                  <span className="loading loading-spinner loading-xs"></span>
                )}
                Place pre-order
              </button>
            </div>
          </form>
        </Modal>
      )}
    </>
  );
}

export default BatchOrderModal;
