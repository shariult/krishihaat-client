"use client";

import React, {
  ComponentPropsWithoutRef,
  ReactNode,
  useEffect,
  useState,
} from "react";
import { useRouter, useSearchParams } from "next/navigation";
import toast from "react-hot-toast";
import FormGroup from "@/components/ui/form/FormGroup";
import { accountTypeOptions, districts } from "@/data/appData";
import { isValidEmail, isValidPassword, isValidStr } from "@/lib/utils";
import authClient from "@/lib/authClient";
import getRedirectPath from "@/lib/getRedirectPath";

type UserFormProps = {
  authType: "signin" | "signup";
  className?: string;
  children?: ReactNode;
} & ComponentPropsWithoutRef<"form">;

type UserFormFieldErrors = {
  name?: string;
  email?: string;
  role?: string;
  farmName?: string;
  phone?: string;
  district?: string;
  password?: string;
};

const INITIAL_FORM_VALUES = {
  name: "",
  email: "",
  role: "user",
  farmName: "",
  phone: "",
  district: "",
  password: "",
};

// seeded demo accounts (server/src/seeds/seedData.ts)
const DEMO_ACCOUNTS = [
  { label: "Buyer", email: "tahmina@example.com", password: "Buyer@123" },
  { label: "Operator", email: "karim@example.com", password: "Operator@123" },
  { label: "Admin", email: "admin@example.com", password: "Admin@123" },
];

function UserForm({ authType, className, children, ...rest }: UserFormProps) {
  const router = useRouter();
  const isSignUp = authType === "signup";

  const [formValues, setFormValues] = useState(INITIAL_FORM_VALUES);
  const [isLoading, setIsLoading] = useState(false);
  const [fieldErrors, setFieldErrors] = useState<UserFormFieldErrors>({});
  const isOperator = formValues.role === "operator";

  const qString = useSearchParams();
  const toastType = qString.get("toast");
  const redirectPath = getRedirectPath(qString.get("redirect"));
  useEffect(() => {
    if (toastType === "auth") {
      // the id stops the same toast from showing twice
      toast.error("Please sign in first!", { id: "auth" });
    }
  }, [toastType]);

  function handleInputChange(
    e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>,
  ) {
    const { name, value } = e.target;
    setFormValues((prev) => ({ ...prev, [name]: value }));
  }

  async function handleSignIn() {
    const email = formValues.email.trim();
    const validationErrors: UserFormFieldErrors = {
      email: isValidEmail(email) ? undefined : "Email is invalid",
      password: formValues.password ? undefined : "Enter your password",
    };
    setFieldErrors(validationErrors);
    if (Object.values(validationErrors).some(Boolean)) return;

    await signIn(email, formValues.password);
  }

  async function signIn(email: string, password: string) {
    setIsLoading(true);

    const { error } = await authClient.signIn.email({ email, password });
    setIsLoading(false);

    if (error) {
      toast.error(error.message ?? "Something went wrong!");
      return;
    }

    toast.success("Sign in successful!");
    router.push(redirectPath);
    router.refresh();
  }

  async function handleDemoSignIn(email: string, password: string) {
    setFieldErrors({});
    setFormValues((prev) => ({ ...prev, email, password }));
    await signIn(email, password);
  }

  async function handleSignUp() {
    setIsLoading(true);
    const payload = {
      name: formValues.name.trim(),
      email: formValues.email.trim(),
      role: formValues.role as "user" | "operator",
      farmName: formValues.farmName.trim(),
      phone: formValues.phone.trim(),
      district: formValues.district,
      password: formValues.password,
    };

    const validationErrors: UserFormFieldErrors = {
      name: isValidStr(payload.name, 1) ? undefined : "Enter a valid name",
      email: isValidEmail(payload.email) ? undefined : "Email is invalid",
      role: ["user", "operator"].includes(payload.role)
        ? undefined
        : "Enter a valid role",
      farmName:
        payload.role !== "operator" || isValidStr(payload.farmName, 1)
          ? undefined
          : "Enter your farm or group name",
      phone: isValidStr(payload.phone, 1)
        ? undefined
        : "Enter a valid phone number",
      district: isValidStr(payload.district, 1)
        ? undefined
        : "Select your district",
      password: isValidPassword(payload.password)
        ? undefined
        : "Password is invalid",
    };

    const hasValidationErrors = Object.values(validationErrors).some(Boolean);
    setFieldErrors(validationErrors);
    if (hasValidationErrors) {
      setIsLoading(false);
      return;
    }

    const { error } = await authClient.signUp.email({
      name: payload.name,
      email: payload.email,
      password: payload.password,
      role: payload.role,
      farmName: payload.role === "operator" ? payload.farmName : undefined,
      phone: payload.phone,
      district: payload.district,
    });
    setIsLoading(false);

    if (error) {
      toast.error(error.message ?? "Something went wrong!");
      return;
    }

    toast.success("Account created!");
    router.push(redirectPath);
    router.refresh();
  }

  async function handleSubmit(e: React.SubmitEvent<HTMLFormElement>) {
    e.preventDefault();
    if (isSignUp) {
      await handleSignUp();
    } else {
      await handleSignIn();
    }
  }

  return (
    <form
      className={`grid gap-4 sm:grid-cols-2 ${className ?? ""}`}
      {...rest}
      onSubmit={handleSubmit}
      noValidate
    >
      {isSignUp && (
        <>
          <fieldset className="sm:col-span-2">
            <legend className="label mb-2">Account type</legend>
            <div className="grid gap-3 sm:grid-cols-2">
              {accountTypeOptions.map((item) => (
                <label
                  key={item.value}
                  className="flex cursor-pointer items-center gap-3 rounded-box border border-base-300 bg-base-50 p-4 has-checked:border-primary has-checked:bg-primary/5"
                >
                  <input
                    type="radio"
                    name="role"
                    value={item.value}
                    className="radio radio-primary radio-sm"
                    checked={formValues.role === item.value}
                    onChange={handleInputChange}
                    disabled={isLoading}
                  />
                  <span className="font-medium">{item.label}</span>
                </label>
              ))}
            </div>
          </fieldset>

          <FormGroup
            labelText="Full name"
            errorText={fieldErrors.name}
            className="sm:col-span-2"
          >
            <input
              type="text"
              name="name"
              className="input w-full"
              placeholder="Your full name"
              autoComplete="name"
              value={formValues.name}
              onChange={handleInputChange}
              disabled={isLoading}
            />
          </FormGroup>

          {isOperator && (
            <FormGroup
              labelText="Farm / group name"
              errorText={fieldErrors.farmName}
              className="sm:col-span-2"
            >
              <input
                type="text"
                name="farmName"
                className="input w-full"
                placeholder="e.g. Barind Mango Growers"
                value={formValues.farmName}
                onChange={handleInputChange}
                disabled={isLoading}
              />
            </FormGroup>
          )}
        </>
      )}

      <FormGroup
        labelText="Email"
        errorText={fieldErrors.email}
        className="sm:col-span-2"
      >
        <input
          type="email"
          name="email"
          className="input w-full"
          placeholder="you@example.com"
          autoComplete="email"
          value={formValues.email}
          onChange={handleInputChange}
          disabled={isLoading}
        />
      </FormGroup>

      <FormGroup
        labelText="Password"
        errorText={fieldErrors.password}
        className="sm:col-span-2"
      >
        <input
          type="password"
          name="password"
          className="input w-full"
          placeholder={isSignUp ? "Create a password" : "Your password"}
          autoComplete={isSignUp ? "new-password" : "current-password"}
          value={formValues.password}
          onChange={handleInputChange}
          disabled={isLoading}
        />
        {isSignUp && (
          <p className="text-sm text-muted">
            At least 6 characters, with one uppercase and one lowercase letter.
          </p>
        )}
      </FormGroup>

      {isSignUp && (
        <>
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

          <FormGroup labelText="District" errorText={fieldErrors.district}>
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
        </>
      )}

      <button
        type="submit"
        className="btn border-0 bg-primary text-primary-content hover:bg-primary-hover sm:col-span-2"
        disabled={isLoading}
      >
        {isLoading && (
          <span className="loading loading-spinner loading-xs"></span>
        )}
        {isSignUp ? "Create account" : "Sign In"}
      </button>

      {children}

      {!isSignUp && (
        <fieldset className="sm:col-span-2">
          <legend className="label mb-2">Try a demo account</legend>
          <div className="grid grid-cols-3 gap-3">
            {DEMO_ACCOUNTS.map((item) => (
              <button
                key={item.email}
                type="button"
                className="btn btn-outline"
                onClick={() => handleDemoSignIn(item.email, item.password)}
                disabled={isLoading}
              >
                {item.label}
              </button>
            ))}
          </div>
        </fieldset>
      )}
    </form>
  );
}

export default UserForm;
