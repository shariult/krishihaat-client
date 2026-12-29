import React from "react";
import Link from "next/link";
import CompanyLogo from "@/components/ui/common/CompanyLogo";
import { GoogleSvg } from "@/components/ui/common/SVGIcons";
import FormEl from "@/components/ui/form/FormEl";
import FormGroup from "@/components/ui/form/FormGroup";
import { accountTypeOptions, districts } from "@/data/appData";
import AuthAside from "../_components/AuthAside";

function SignupPage() {
  return (
    <div className="grid min-h-screen lg:grid-cols-2">
      <AuthAside
        heading="Join the farm-to-home market"
        text="Buy the season's harvest before it is picked, or list your own batch and get paid before harvest."
        points={[
          "Buyers pre-order by the kilogram and pay securely",
          "Farmer groups get verified, then post harvest batches",
          "No middlemen between the field and your table",
        ]}
        image="/img/crops/himsagar-mango.jpg"
      />

      <main className="flex items-center justify-center px-4 py-10 sm:px-8">
        <div className="w-full max-w-lg">
          <CompanyLogo className="mb-8 lg:hidden" />

          <h1 className="heading-2">Create your account</h1>
          <p className="mt-2 text-muted">
            Already Registered?{" "}
            <Link
              href="/signin"
              className="font-medium text-primary hover:underline"
            >
              Signin
            </Link>
          </p>

          <div className="mt-8">
            <button type="button" className="btn btn-outline w-full">
              <GoogleSvg className="h-5 w-5" />
              Sign up with Google
            </button>
            <div className="divider my-6 text-xs text-muted">
              or use your email
            </div>
          </div>

          {/* The farm name field appears when "Operator" is selected (CSS only) */}
          <FormEl className="group/form grid gap-4 sm:grid-cols-2">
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
                At least 6 characters, with one uppercase and one lowercase
                letter.
              </p>
            </FormGroup>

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

            <button
              type="submit"
              className="btn border-0 bg-primary text-primary-content hover:bg-primary-hover sm:col-span-2"
            >
              Create account
            </button>
          </FormEl>
        </div>
      </main>
    </div>
  );
}

export default SignupPage;
