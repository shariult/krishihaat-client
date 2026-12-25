import React from "react";
import Link from "next/link";
import CompanyLogo from "@/components/ui/common/CompanyLogo";
import { GoogleSvg } from "@/components/ui/common/SVGIcons";
import FormEl from "@/components/ui/form/FormEl";
import FormGroup from "@/components/ui/form/FormGroup";
import AuthAside from "../_components/AuthAside";

function SigninPage() {
  return (
    <div className="grid min-h-screen lg:grid-cols-2">
      <AuthAside
        heading="Welcome back to the harvest"
        text="Log in to track your pre-orders, manage your batches or keep an eye on the platform."
        points={[
          "Follow every order from payment to delivery",
          "Operators can update batch status in one click",
          "Your payment history stays in one place",
        ]}
        image="/img/crops/chinigura-rice.jpg"
      />

      <main className="flex items-center justify-center px-4 py-10 sm:px-8">
        <div className="w-full max-w-md">
          <CompanyLogo className="mb-8 lg:hidden" />

          <h1 className="heading-2">Signin to your account</h1>
          <p className="mt-2 text-muted">
            New to KrishiHaat?{" "}
            <Link
              href="/signup"
              className="font-medium text-primary hover:underline"
            >
              Create an account
            </Link>
          </p>

          <div className="mt-8">
            <button type="button" className="btn btn-outline w-full">
              <GoogleSvg className="h-5 w-5" />
              Continue with Google
            </button>
            <div className="divider my-6 text-xs text-muted">
              or use your email
            </div>
          </div>

          <FormEl className="space-y-4">
            <FormGroup labelText="Email">
              <input
                type="email"
                name="email"
                className="input w-full"
                placeholder="you@example.com"
                autoComplete="email"
              />
            </FormGroup>

            <FormGroup labelText="Password">
              <input
                type="password"
                name="password"
                className="input w-full"
                placeholder="Your password"
                autoComplete="current-password"
              />
            </FormGroup>

            <button
              type="submit"
              className="btn btn-block border-0 bg-primary text-primary-content hover:bg-primary-hover"
            >
              Signin
            </button>
          </FormEl>
        </div>
      </main>
    </div>
  );
}

export default SigninPage;
