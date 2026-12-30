"use client";

import React, { useState, type ReactNode } from "react";
import { useRouter } from "next/navigation";
import toast from "react-hot-toast";
import FormGroup from "@/components/ui/form/FormGroup";
import Modal from "@/components/ui/common/Modal";
import { cropCategories } from "@/data/appData";
import { createCropAction, updateCropAction } from "@/lib/adminActions";
import uploadImageToImgBB from "@/lib/uploadImage";
import type { TCrop, TCropCategoryName } from "@/types";

type CropFormButtonProps = {
  crop?: TCrop; // given when editing
  triggerLabel: ReactNode;
  triggerClassName: string;
  title: string;
};

type CropFormErrors = {
  name?: string;
  category?: string;
  season?: string;
  image?: string;
  description?: string;
};

function CropFormButton(props: CropFormButtonProps) {
  const { crop, triggerLabel, triggerClassName, title } = props;
  const router = useRouter();

  const initialValues = {
    name: crop?.name ?? "",
    category: crop?.category ?? "",
    season: crop?.season ?? "",
    description: crop?.description ?? "",
  };
  const [isOpen, setIsOpen] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [formValues, setFormValues] = useState<typeof initialValues>(initialValues);
  const [imageFile, setImageFile] = useState<File | null>(null);
  const [errors, setErrors] = useState<CropFormErrors>({});

  function openForm() {
    setFormValues(initialValues);
    setImageFile(null);
    setErrors({});
    setIsOpen(true);
  }

  function handleInputChange(
    e: React.ChangeEvent<
      HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement
    >,
  ) {
    const { name, value } = e.target;
    setFormValues((prev) => ({ ...prev, [name]: value }));
  }

  async function handleSubmit(e: React.SubmitEvent<HTMLFormElement>) {
    e.preventDefault();

    const validationErrors: CropFormErrors = {
      name: formValues.name.trim() ? undefined : "Enter the crop name",
      category: formValues.category ? undefined : "Select a category",
      season: formValues.season.trim() ? undefined : "Enter the season",
      image: imageFile || crop?.image ? undefined : "Choose an image",
      description: formValues.description.trim()
        ? undefined
        : "Enter a short description",
    };
    setErrors(validationErrors);
    if (Object.values(validationErrors).some(Boolean)) return;

    setIsLoading(true);

    let image = crop?.image ?? "";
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
      name: formValues.name.trim(),
      category: formValues.category as TCropCategoryName,
      season: formValues.season.trim(),
      description: formValues.description.trim(),
      image,
    };
    const res = crop
      ? await updateCropAction(crop._id, data)
      : await createCropAction({ ...data, isActive: true });
    setIsLoading(false);

    if (!res.isSuccess) {
      toast.error(res.error.message);
      return;
    }

    toast.success(crop ? "Crop updated!" : "Crop added!");
    setIsOpen(false);
    router.refresh();
  }

  return (
    <>
      <button
        type="button"
        className={triggerClassName}
        onClick={openForm}
        title={title}
        aria-label={title}
      >
        {triggerLabel}
      </button>

      {isOpen && (
        <Modal onClose={() => setIsOpen(false)}>
          <h2 className="heading-3 mb-6">{title}</h2>

          <form
            className="grid gap-4 text-left sm:grid-cols-2"
            onSubmit={handleSubmit}
            noValidate
          >
            <FormGroup
              labelText="Name"
              errorText={errors.name}
              className="sm:col-span-2"
            >
              <input
                type="text"
                name="name"
                className="input w-full"
                placeholder="e.g. Himsagar Mango"
                value={formValues.name}
                onChange={handleInputChange}
                disabled={isLoading}
              />
            </FormGroup>

            <FormGroup labelText="Category" errorText={errors.category}>
              <select
                name="category"
                className="select w-full"
                value={formValues.category}
                onChange={handleInputChange}
                disabled={isLoading}
              >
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

            <FormGroup labelText="Season" errorText={errors.season}>
              <input
                type="text"
                name="season"
                className="input w-full"
                placeholder="e.g. May to July"
                value={formValues.season}
                onChange={handleInputChange}
                disabled={isLoading}
              />
            </FormGroup>

            <FormGroup
              labelText={crop ? "Replace image (optional)" : "Image"}
              errorText={errors.image}
              className="sm:col-span-2"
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
              labelText="Description"
              errorText={errors.description}
              className="sm:col-span-2"
            >
              <textarea
                name="description"
                className="textarea w-full"
                rows={3}
                value={formValues.description}
                onChange={handleInputChange}
                disabled={isLoading}
              ></textarea>
            </FormGroup>

            <div className="flex justify-end sm:col-span-2">
              <button
                type="submit"
                className="btn border-0 bg-primary text-primary-content hover:bg-primary-hover"
                disabled={isLoading}
              >
                {isLoading && (
                  <span className="loading loading-spinner loading-xs"></span>
                )}
                {crop ? "Save changes" : "Add crop"}
              </button>
            </div>
          </form>
        </Modal>
      )}
    </>
  );
}

export default CropFormButton;
