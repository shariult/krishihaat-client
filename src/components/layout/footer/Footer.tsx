import React, { ComponentPropsWithoutRef } from "react";
import { PiEnvelopeSimple, PiMapPin, PiPhone } from "react-icons/pi";
import CompanyLogo from "@/components/ui/common/CompanyLogo";
import FooterItem from "./FooterItem";
import FooterSocialLink from "./FooterSocialLink";
import {
  cropCategories,
  footerQuickLinks,
  siteInfo,
  socialLinks,
} from "@/data/appData";

type FooterProps = {
  className?: string;
} & ComponentPropsWithoutRef<"footer">;

function Footer(props: FooterProps) {
  const { className, ...rest } = props;

  return (
    <footer
      className={`border-t border-base-300 bg-base-200 ${className ? className : ""}`}
      {...rest}
    >
      <div className="mx-auto grid w-full max-w-7xl gap-10 px-4 py-14 sm:grid-cols-2 lg:grid-cols-4 lg:px-8">
        <div className="space-y-4">
          <CompanyLogo />
          <p className="max-w-xs text-muted">{siteInfo.tagline}</p>
          <div className="flex gap-3">
            {socialLinks.map((item) => {
              const Icon = item.icon;
              return (
                <FooterSocialLink
                  key={item.id}
                  href={item.href}
                  aria-label={item.label}
                >
                  <Icon className="text-xl" />
                </FooterSocialLink>
              );
            })}
          </div>
        </div>

        <nav aria-label="Quick links">
          <h2 className="heading-3 mb-4">Quick links</h2>
          <ul className="space-y-2 text-muted">
            {footerQuickLinks.map((item) => (
              <FooterItem key={item.id} href={item.href}>
                {item.label}
              </FooterItem>
            ))}
          </ul>
        </nav>

        <nav aria-label="Crop categories">
          <h2 className="heading-3 mb-4">Crop categories</h2>
          <ul className="space-y-2 text-muted">
            {cropCategories.map((item) => (
              <FooterItem
                key={item.id}
                href={`/batches?category=${encodeURIComponent(item.title)}`}
              >
                {item.title}
              </FooterItem>
            ))}
          </ul>
        </nav>

        <div>
          <h2 className="heading-3 mb-4">Contact</h2>
          <ul className="space-y-3 text-muted">
            <li className="flex items-start gap-3">
              <PiEnvelopeSimple className="mt-1 shrink-0 text-lg text-primary" />
              <a className="link link-hover" href={`mailto:${siteInfo.email}`}>
                {siteInfo.email}
              </a>
            </li>
            <li className="flex items-start gap-3">
              <PiPhone className="mt-1 shrink-0 text-lg text-primary" />
              <a className="link link-hover" href={`tel:${siteInfo.phone}`}>
                {siteInfo.phone}
              </a>
            </li>
            <li className="flex items-start gap-3">
              <PiMapPin className="mt-1 shrink-0 text-lg text-primary" />
              <span>{siteInfo.address}</span>
            </li>
          </ul>
        </div>
      </div>

      <div className="border-t border-base-300 py-5 text-center text-sm text-muted">
        &copy; {siteInfo.copyrightYear} {siteInfo.name}. All rights reserved.
      </div>
    </footer>
  );
}

export default Footer;
