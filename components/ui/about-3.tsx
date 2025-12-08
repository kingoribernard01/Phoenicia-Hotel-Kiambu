import React from "react";
import { Button } from "./button";

interface About3Props {
  title?: string;
  description?: string;
  mainImage?: {
    src: string;
    alt: string;
  };
  secondaryImage?: {
    src: string;
    alt: string;
  };
  breakout?: {
    src: string;
    alt: string;
    title?: string;
    description?: string;
    buttonText?: string;
    buttonUrl?: string;
  };
  companiesTitle?: string;
  companies?: Array<{
    src: string;
    alt: string;
    name?: string; // Added optional name for alt text rendering
  }>;
  achievementsTitle?: string;
  achievementsDescription?: string;
  achievements?: Array<{
    label: string;
    value: string;
  }>;
}

const defaultCompanies = [
  {
    src: "https://shadcnblocks.com/images/block/logos/company/fictional-company-logo-1.svg",
    alt: "Arc",
  },
  {
    src: "https://shadcnblocks.com/images/block/logos/company/fictional-company-logo-2.svg",
    alt: "Descript",
  },
];

const defaultAchievements = [
  { label: "Companies Supported", value: "300+" },
  { label: "Projects Finalized", value: "800+" },
  { label: "Happy Customers", value: "99%" },
  { label: "Recognized Awards", value: "10+" },
];

export const About3 = ({
  title = "About Us",
  description = "Shadcnblocks is a passionate team dedicated to creating innovative solutions that empower businesses to thrive in the digital age.",
  mainImage = {
    src: "https://shadcnblocks.com/images/block/placeholder-1.svg",
    alt: "placeholder",
  },
  secondaryImage = {
    src: "https://shadcnblocks.com/images/block/placeholder-2.svg",
    alt: "placeholder",
  },
  breakout = {
    src: "https://shadcnblocks.com/images/block/block-1.svg",
    alt: "logo",
    title: "Hundreds of blocks at Shadcnblocks.com",
    description:
      "Providing businesses with effective tools to improve workflows, boost efficiency, and encourage growth.",
    buttonText: "Discover more",
    buttonUrl: "https://shadcnblocks.com",
  },
  companiesTitle = "Valued by clients worldwide",
  companies = defaultCompanies,
  achievementsTitle = "Our Achievements in Numbers",
  achievementsDescription = "Providing businesses with effective tools to improve workflows, boost efficiency, and encourage growth.",
  achievements = defaultAchievements,
}: About3Props = {}) => {
  return (
    <section className="py-16 md:py-24 bg-white" id="about">
      <div className="container mx-auto px-4 md:px-8">
        <div className="mb-14 grid gap-5 text-center md:grid-cols-2 md:text-left">
          <h1 className="text-4xl md:text-5xl font-serif font-bold text-gray-900">{title}</h1>
          <p className="text-gray-600 leading-relaxed text-lg">{description}</p>
        </div>
        <div className="grid gap-7 lg:grid-cols-3">
          <img
            src={mainImage.src}
            alt={mainImage.alt}
            className="size-full max-h-[620px] w-full rounded-xl object-cover lg:col-span-2 shadow-lg"
          />
          <div className="flex flex-col gap-7 md:flex-row lg:flex-col">
            <div className="flex flex-col justify-between gap-6 rounded-xl bg-slate-50 p-7 md:w-1/2 lg:w-auto shadow-sm border border-slate-100">
              {breakout.src && (
                  <img
                    src={breakout.src}
                    alt={breakout.alt}
                    className="mr-auto h-12 w-auto object-contain"
                  />
              )}
              
              <div>
                <p className="mb-2 text-lg font-serif font-semibold text-gray-900">{breakout.title}</p>
                <p className="text-gray-600 text-sm">{breakout.description}</p>
              </div>
              {breakout.buttonText && (
                  <Button variant="outline" className="mr-auto border-gray-300 hover:bg-gray-100 text-gray-800" asChild>
                    <a href={breakout.buttonUrl}>
                      {breakout.buttonText}
                    </a>
                  </Button>
              )}
            </div>
            <img
              src={secondaryImage.src}
              alt={secondaryImage.alt}
              className="grow basis-0 rounded-xl object-cover md:w-1/2 lg:min-h-0 lg:w-auto shadow-md"
            />
          </div>
        </div>
        <div className="py-20 border-b border-gray-100">
          <p className="text-center font-serif text-2xl text-gray-800 mb-8">{companiesTitle} </p>
          <div className="flex flex-wrap justify-center gap-8 md:gap-16 items-center">
            {companies.map((company, idx) => (
              <div className="flex items-center justify-center grayscale hover:grayscale-0 transition-all duration-300 opacity-70 hover:opacity-100" key={company.alt + idx}>
                {company.src ? (
                    <img
                    src={company.src}
                    alt={company.alt}
                    className="h-8 md:h-10 w-auto object-contain"
                  />
                ) : (
                    <span className="text-xl font-bold text-gray-400">{company.alt}</span>
                )}
                
              </div>
            ))}
          </div>
        </div>
        <div className="relative overflow-hidden rounded-xl bg-slate-900 text-white p-10 md:p-16 mt-16 shadow-2xl">
          <div className="flex flex-col gap-4 text-center md:text-left relative z-10">
            <h2 className="text-3xl md:text-4xl font-serif font-semibold">{achievementsTitle}</h2>
            <p className="max-w-screen-sm text-slate-300">
              {achievementsDescription}
            </p>
          </div>
          <div className="mt-10 flex flex-wrap justify-between gap-10 text-center relative z-10">
            {achievements.map((item, idx) => (
              <div className="flex flex-col gap-2" key={item.label + idx}>
                <p className="text-slate-400 text-sm uppercase tracking-wider">{item.label}</p>
                <span className="text-4xl font-semibold md:text-6xl text-white">
                  {item.value}
                </span>
              </div>
            ))}
          </div>
          <div className="pointer-events-none absolute -top-1 right-1 z-0 hidden h-full w-full bg-[linear-gradient(to_right,hsl(var(--muted-foreground))_1px,transparent_1px),linear-gradient(to_bottom,hsl(var(--muted-foreground))_1px,transparent_1px)] bg-[size:80px_80px] opacity-10 [mask-image:linear-gradient(to_bottom_right,#000,transparent,transparent)] md:block"></div>
        </div>
      </div>
    </section>
  );
};