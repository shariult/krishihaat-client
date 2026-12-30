"use client";

import React, { useState, type ReactNode } from "react";
import { useRouter } from "next/navigation";
import toast from "react-hot-toast";
import FormGroup from "@/components/ui/form/FormGroup";
import { districts } from "@/data/appData";
import {
  createBatchAction,
  updateBatchAction,
  type TOperatorBatch,
} from "@/lib/batchActions";
import uploadImageToImgBB from "@/lib/uploadImage";
import type { TCrop } from "@/types";

type BatchFormProps = {
  batch?: TOperatorBatch; // given when editing
  crops?: TCrop[]; // needed when adding
  children?: ReactNode; // extra read-only fields
  onSaved?: () => void;
};

type BatchFormErrors = Record<string, string | undefined>;

/* The number fields, with the smallest value allowed */
const numberFields = [
  { name: "totalKg", label: "Total kg", whole: true, hint: "e.g. 2000" },
  { name: "pricePerKg", label: "Price per kg (BDT)", hint: "e.g. 120" },
  { name: "minOrderKg", label: "Minimum order (kg)", whole: true, hint: "e.g. 5" },
  { name: "deliveryCharge", label: "Delivery charge (BDT)", hint: "e.g. 150" },
] as const;

function getTomorrow() {
  return new Date(Date.now() + 24 * 60 * 60 * 1000).toISOString().slice(0, 10);
}

function BatchForm({ batch, crops = [], children, onSaved }: BatchFormProps) {
  const router = useRouter();
  const soldKg = batch ? batch.totalKg - batch.availableKg : 0;
  const oldHarvestDate = batch?.harvestDate.slice(0, 10) ?? "";

  const [formValues, setFormValues] = useState({
    cropId: batch?.cropId?._id ?? "",
    district: batch?.district ?? "",
    title: batch?.title ?? "",
    description: batch?.description ?? "",
    harvestDate: oldHarvestDate,
    totalKg: String(batch?.totalKg ?? ""),
    pricePerKg: String(batch?.pricePerKg ?? ""),
    minOrderKg: String(batch?.minOrderKg ?? ""),
    deliveryCharge: String(batch?.deliveryCharge ?? ""),
  });
  const [imageFile, setImageFile] = useState<File | null>(null);
  const [errors, setErrors] = useState<BatchFormErrors>({});
  const [isLoading, setIsLoading] = useState(false);

  function handleInputChange(
    e: React.ChangeEvent<
      HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement
    >,
  ) {
    const { name, value } = e.target;
    setFormValues((prev) => ({ ...prev, [name]: value }));
  }

  function validate() {
    const result: BatchFormErrors = {};
    const { harvestDate, totalKg, minOrderKg } = formValues;

    if (!batch && !formValues.cropId) result.cropId = "Select a crop";
    if (!formValues.district) result.district = "Select a district";
    if (!formValues.title.trim()) result.title = "Enter a title";
    if (!formValues.description.trim()) {
      result.description = "Enter a description";
    }
    if (!imageFile && !batch?.image) result.image = "Choose an image";

    if (!harvestDate) {
      result.harvestDate = "Select the harvest date";
    } else if (harvestDate !== oldHarvestDate && harvestDate < getTomorrow()) {
      result.harvestDate = "Harvest date must be in the future";
    }

    numberFields.forEach((field) => {
      const value = Number(formValues[field.name]);
      if (!(value > 0)) {
        result[field.name] = "Enter a positive number";
      } else if ("whole" in field && !Number.isInteger(value)) {
        result[field.name] = "Enter a whole number";
      }
    });
    if (!result.totalKg && Number(totalKg) < soldKg) {
      result.totalKg = `${soldKg} kg is already sold`;
    }
    if (!result.minOrderKg && Number(minOrderKg) > Number(totalKg)) {
      result.minOrderKg = "Cannot be more than total kg";
    }

    return result;
  }

  async function handleSubmit(e: React.SubmitEvent<HTMLFormElement>) {
    e.preventDefault();

    const validationErrors = validate();
    setErrors(validationErrors);
    if (Object.keys(validationErrors).length > 0) return;

    setIsLoading(true);

    let image = batch?.image ?? "";
    if (imageFile) {
      const url = await uploadImageToImgBB(imageFile);
      if (!url) {
        setIsLoading(false);
        toast.error("Image upload failed. Please try again!");
        return;
      }
      image = url;
    }

    const data = {
      title: formValues.title.trim(),
      description: formValues.description.trim(),
      image,
      district: formValues.district,
      harvestDate: formValues.harvestDate,
      totalKg: Number(formValues.totalKg),
      pricePerKg: Number(formValues.pricePerKg),
      minOrderKg: Number(formValues.minOrderKg),
      deliveryCharge: Number(formValues.deliveryCharge),
    };
    const res = batch
      ? await updateBatchAction(batch._id, data)
      : await createBatchAction({ ...data, cropId: formValues.cropId });
    setIsLoading(false);

    if (!res.isSuccess) {
      toast.error(res.error.message);
      return;
    }

    toast.success(batch ? "Batch updated!" : "Batch created!");
    onSaved?.();
    router.refresh();
  }

  return (
    <form
      className="grid gap-4 text-left md:grid-cols-2"
      onSubmit={handleSubmit}
      noValidate
    >
      {batch ? (
        <FormGroup labelText="Crop (cannot be changed)">
          <input
            type="text"
            className="input w-full"
            value={batch.cropId?.name ?? ""}
            readOnly
            disabled
          />
        </FormGroup>
      ) : (
        <FormGroup labelText="Crop" errorText={errors.cropId}>
          <select
            name="cropId"
            className="select w-full"
            value={formValues.cropId}
            onChange={handleInputChange}
            disabled={isLoading}
          >
            <option value="" disabled>
              Select an active crop
            </option>
            {crops.map((crop) => (
              <option key={crop._id} value={crop._id}>
                {crop.name} ({crop.category})
              </option>
            ))}
          </select>
        </FormGroup>
      )}

      <FormGroup labelText="District" errorText={errors.district}>
        <select
          name="district"
          className="select w-full"
          value={formValues.district}
          onChange={handleInputChange}
          disabled={isLoading}
        >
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

      <FormGroup
        labelText="Title"
        errorText={errors.title}
        className="md:col-span-2"
      >
        <input
          type="text"
          name="title"
          className="input w-full"
          placeholder="e.g. Rajshahi Himsagar Mango, early harvest"
          value={formValues.title}
          onChange={handleInputChange}
          disabled={isLoading}
        />
      </FormGroup>

      <FormGroup
        labelText="Description"
        errorText={errors.description}
        className="md:col-span-2"
      >
        <textarea
          name="description"
          className="textarea w-full"
          rows={4}
          placeholder="Tell buyers about the farm, quality and packing"
          value={formValues.description}
          onChange={handleInputChange}
          disabled={isLoading}
        ></textarea>
      </FormGroup>

      <FormGroup
        labelText={batch ? "Replace image (optional)" : "Batch image"}
        errorText={errors.image}
        className="md:col-span-2"
      >
        <input
          type="file"
          accept="image/*"
          className="file-input w-full"
          onChange={(e) => setImageFile(e.target.files?.[0] ?? null)}
          disabled={isLoading}
        />
      </FormGroup>

      <FormGroup
        labelText="Harvest date"
        errorText={errors.harvestDate}
        className="md:col-span-2"
      >
        <input
          type="date"
          name="harvestDate"
          className="input w-full"
          value={formValues.harvestDate}
          onChange={handleInputChange}
          disabled={isLoading}
        />
      </FormGroup>

      {numberFields.map((field) => (
        <FormGroup
          key={field.name}
          labelText={field.label}
          errorText={errors[field.name]}
        >
          <input
            type="number"
            name={field.name}
            className="input w-full"
            min={1}
            placeholder={field.hint}
            value={formValues[field.name]}
            onChange={handleInputChange}
            disabled={isLoading}
          />
        </FormGroup>
      ))}

      {children}

      <div className="flex justify-end md:col-span-2">
        <button
          type="submit"
          className="btn border-0 bg-primary text-primary-content hover:bg-primary-hover"
          disabled={isLoading}
        >
          {isLoading && (
            <span className="loading loading-spinner loading-xs"></span>
          )}
          {batch ? "Save changes" : "Create batch"}
        </button>
      </div>
    </form>
  );
}

export default BatchForm;
