"use client";

import React, { ComponentPropsWithoutRef, ReactNode } from "react";
import FormGroup from "../form/FormGroup";
import { accountTypeOptions, districts } from "@/data/appData";

type UserFormProps = {
  authType: "signin" | "signup";
  className?: string;
  children?: ReactNode;
} & ComponentPropsWithoutRef<"form">;

function UserForm(props: UserFormProps) {
  const { authType, className, ...rest } = props;
  return (
    <form
      className={`group/form grid gap-4 sm:grid-cols-2 ${className ? className : ""}`}
      {...rest}
    >
      {authType === "signup" && (
        <>
          <fieldset className="sm:col-span-2">
            <legend className="label mb-2">Account type</legend>
            <div className="grid gap-3 sm:grid-cols-2">
              {accountTypeOptions.map((item, index) => (
                <label
                  key={item.value}
                  className="flex cursor-pointer items-center gap-3 rounded-box border border-base-300 bg-base-50 p-4 has-checked:border-primary has-checked:bg-primary/5"
                >
                  <input
                    type="radio"
                    name="role"
                    value={item.value}
                    className="radio radio-primary radio-sm"
                    defaultChecked={index === 0}
                  />
                  <span className="font-medium">{item.label}</span>
                </label>
              ))}
            </div>
          </fieldset>

          <FormGroup labelText="Full name" className="sm:col-span-2">
            <input
              type="text"
              name="name"
              className="input w-full"
              placeholder="Your full name"
              autoComplete="name"
            />
          </FormGroup>

          <div className="hidden group-has-[input[value=operator]:checked]/form:block sm:col-span-2">
            <FormGroup labelText="Farm / group name">
              <input
                type="text"
                name="farmName"
                className="input w-full"
                placeholder="e.g. Barind Mango Growers"
              />
            </FormGroup>
          </div>
        </>
      )}

      <FormGroup labelText="Email" className="sm:col-span-2">
        <input
          type="email"
          name="email"
          className="input w-full"
          placeholder="you@example.com"
          autoComplete="email"
        />
      </FormGroup>

      <FormGroup labelText="Password" className="sm:col-span-2">
        <input
          type="password"
          name="password"
          className="input w-full"
          placeholder="Create a password"
          autoComplete="new-password"
        />
        <p className="text-sm text-muted">
          At least 6 characters, with one uppercase and one lowercase letter.
        </p>
      </FormGroup>

      {authType === "signup" && (
        <>
          <FormGroup labelText="Phone">
            <input
              type="tel"
              name="phone"
              className="input w-full"
              placeholder="01XXXXXXXXX"
              autoComplete="tel"
            />
          </FormGroup>

          <FormGroup labelText="District">
            <select name="district" className="select w-full" defaultValue="">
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
      >
        {authType === "signup" ? "Create account" : "Sign In"}
      </button>
    </form>
  );
}

export default UserForm;
