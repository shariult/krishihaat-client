"use client";

import React, { useState } from "react";
import { useRouter } from "next/navigation";
import toast from "react-hot-toast";
import { PiUploadSimpleBold } from "react-icons/pi";
import FormGroup from "@/components/ui/form/FormGroup";
import { districts } from "@/data/appData";
import authClient, { type AuthUser } from "@/lib/authClient";
import uploadImageToImgBB from "@/lib/uploadImage";
import { isValidStr } from "@/lib/utils";

const MAX_IMAGE_SIZE = 5 * 1024 * 1024;

type ProfileFormFieldErrors = {
  image?: string;
  name?: string;
  phone?: string;
  farmName?: string;
};

function ProfileForm({ user }: { user: AuthUser }) {
  const router = useRouter();
  const isOperator = user.role === "operator";

  const initialFormValues = {
    name: user.name ?? "",
    phone: user.phone ?? "",
    district: user.district ?? "",
    address: user.address ?? "",
    farmName: user.farmName ?? "",
  };
  const [formValues, setFormValues] = useState(initialFormValues);
  const [imageFile, setImageFile] = useState<File | null>(null);
  const [preview, setPreview] = useState<string | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const [fieldErrors, setFieldErrors] = useState<ProfileFormFieldErrors>({});
  const displayedImage = preview ?? user.image;

  function handleInputChange(
    e: React.ChangeEvent<
      HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement
    >,
  ) {
    const { name, value } = e.target;
    setFormValues((prev) => ({ ...prev, [name]: value }));
  }

  function clearImage() {
    setImageFile(null);
    setPreview(null);
  }

  function handleImageChange(e: React.ChangeEvent<HTMLInputElement>) {
    const file = e.target.files?.[0];
    e.target.value = ""; // so the same file can be picked again
    if (!file) return;

    if (!file.type.startsWith("image/") || file.size > MAX_IMAGE_SIZE) {
      clearImage();
      setFieldErrors((prev) => ({
        ...prev,
        image: "Choose an image up to 5 MB",
      }));
      return;
    }

    setFieldErrors((prev) => ({ ...prev, image: undefined }));
    setImageFile(file);
    const fileReader = new FileReader();
    fileReader.onload = () => setPreview(fileReader.result as string);
    fileReader.readAsDataURL(file);
  }

  function handleReset() {
    setFormValues(initialFormValues);
    setFieldErrors({});
    clearImage();
  }

  async function handleSubmit(e: React.SubmitEvent<HTMLFormElement>) {
    e.preventDefault();

    const payload = {
      name: formValues.name.trim(),
      phone: formValues.phone.trim(),
      address: formValues.address.trim(),
      farmName: formValues.farmName.trim(),
    };

    const validationErrors: ProfileFormFieldErrors = {
      name: isValidStr(payload.name, 1) ? undefined : "Enter your name",
      phone:
        payload.phone === "" || isValidStr(payload.phone, 11)
          ? undefined
          : "Enter a valid phone number, e.g. 01XXXXXXXXX",
      farmName:
        !isOperator || isValidStr(payload.farmName, 1)
          ? undefined
          : "Enter your farm or group name",
    };
    setFieldErrors(validationErrors);
    if (Object.values(validationErrors).some(Boolean)) return;

    setIsLoading(true);

    let image: string | undefined;
    if (imageFile) {
      const url = await uploadImageToImgBB(imageFile);
      if (!url) {
        setIsLoading(false);
        toast.error("Image upload failed. Please try again!");
        return;
      }
      image = url;
    }

    const { error } = await authClient.updateUser({
      name: payload.name,
      phone: payload.phone,
      address: payload.address,
      district: formValues.district || undefined,
      farmName: isOperator ? payload.farmName : undefined,
      image,
    });
    setIsLoading(false);

    if (error) {
      toast.error(error.message ?? "Something went wrong!");
      return;
    }

    clearImage();
    toast.success("Profile updated!");
    router.refresh();
  }

  return (
    <form
      className="grid gap-4 rounded-box border border-base-300 bg-base-50 p-6 sm:grid-cols-2 xl:col-span-2"
      onSubmit={handleSubmit}
      noValidate
    >
      <FormGroup
        labelText="Profile photo"
        errorText={fieldErrors.image}
        className="sm:col-span-2"
      >
        <label className="flex cursor-pointer items-center gap-4 rounded-box border-2 border-dashed border-base-300 bg-base-100 p-4 hover:border-primary">
          {displayedImage ? (
            // eslint-disable-next-line @next/next/no-img-element
            <img
              src={displayedImage}
              alt="Profile photo preview"
              className="size-12 shrink-0 rounded-lg object-cover"
            />
          ) : (
            <span className="grid size-12 shrink-0 place-items-center rounded-lg bg-base-200 text-muted">
              <PiUploadSimpleBold className="text-2xl" />
            </span>
          )}
          <span>
            <span className="block text-sm font-medium">
              Click to choose a new photo
            </span>
            <span className="block text-xs text-muted">
              JPG or PNG, up to 5 MB
            </span>
          </span>
          <input
            type="file"
            accept="image/*"
            className="sr-only"
            onChange={handleImageChange}
            disabled={isLoading}
          />
        </label>
      </FormGroup>

      <FormGroup labelText="Full name" errorText={fieldErrors.name}>
        <input
          type="text"
          name="name"
          className="input w-full"
          autoComplete="name"
          value={formValues.name}
          onChange={handleInputChange}
          disabled={isLoading}
        />
      </FormGroup>

      <FormGroup labelText="Phone" errorText={fieldErrors.phone}>
        <input
          type="tel"
          name="phone"
          className="input w-full"
          placeholder="01XXXXXXXXX"
          autoComplete="tel"
          value={formValues.phone}
          onChange={handleInputChange}
          disabled={isLoading}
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
          value={user.role ?? ""}
          readOnly
          disabled
        />
      </FormGroup>

      <FormGroup labelText="District">
        <select
          name="district"
          className="select w-full"
          value={formValues.district}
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

      {isOperator && (
        <FormGroup
          labelText="Farm / group name"
          errorText={fieldErrors.farmName}
        >
          <input
            type="text"
            name="farmName"
            className="input w-full"
            value={formValues.farmName}
            onChange={handleInputChange}
            disabled={isLoading}
          />
        </FormGroup>
      )}

      <FormGroup
        labelText={isOperator ? "Farm address" : "Delivery address"}
        className="sm:col-span-2"
      >
        <textarea
          name="address"
          className="textarea w-full"
          rows={3}
          value={formValues.address}
          onChange={handleInputChange}
          disabled={isLoading}
        ></textarea>
      </FormGroup>

      <div className="flex justify-end gap-3 sm:col-span-2">
        <button
          type="button"
          className="btn btn-ghost"
          onClick={handleReset}
          disabled={isLoading}
        >
          Reset
        </button>
        <button
          type="submit"
          className="btn border-0 bg-primary text-primary-content hover:bg-primary-hover"
          disabled={isLoading}
        >
          {isLoading && (
            <span className="loading loading-spinner loading-xs"></span>
          )}
          Save changes
        </button>
      </div>
    </form>
  );
}

export default ProfileForm;
