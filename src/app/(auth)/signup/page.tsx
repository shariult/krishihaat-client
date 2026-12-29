import React from "react";
import Link from "next/link";
import CompanyLogo from "@/components/ui/common/CompanyLogo";
import { GoogleSvg } from "@/components/ui/common/SVGIcons";
import AuthAside from "../_components/AuthAside";
import UserForm from "@/components/ui/user/UserForm";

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
              Sign In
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

          <UserForm authType="signup" />
        </div>
      </main>
    </div>
  );
}

export default SignupPage;
