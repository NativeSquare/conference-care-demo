"use client";

import * as React from "react";

import {
  Carousel,
  CarouselContent,
  CarouselItem,
  type CarouselApi,
} from "@/components/ui/carousel";
import { TESTIMONIALS, type Testimonial } from "@/lib/data/testimonials";
import { cn } from "@/lib/utils";

interface Testimonial28Props {
  testimonials?: Testimonial[];
}

const Testimonial28 = ({
  testimonials = TESTIMONIALS,
}: Testimonial28Props) => {
  const [api, setApi] = React.useState<CarouselApi>();
  const [selectedIndex, setSelectedIndex] = React.useState(0);

  React.useEffect(() => {
    if (!api) return;
    const onSelect = () => setSelectedIndex(api.selectedScrollSnap());
    onSelect();
    api.on("select", onSelect);
    api.on("reInit", onSelect);
    return () => {
      api.off("select", onSelect);
      api.off("reInit", onSelect);
    };
  }, [api]);

  return (
    <section className="testimonials relative overflow-hidden bg-gradient-to-b from-white via-[#f5f8ff] to-[#f7f7f7] px-[env(safe-area-inset-left)] pt-8 md:pt-[42px] lg:pt-[58px]">
      <Carousel
        setApi={setApi}
        opts={{ loop: true, align: "center" }}
        className="[&>div]:overflow-visible"
      >
        <button
          type="button"
          aria-label="Previous testimonial"
          onClick={() => api?.scrollPrev()}
          className="absolute top-[44%] left-1/2 z-10 hidden -translate-x-[352px] items-center justify-center rounded-full outline-none md:flex lg:top-[41%] lg:left-[42%] lg:-translate-x-[372px] xl:left-1/2 xl:-translate-x-[464px]"
        >
          <ArrowButton direction="prev" />
        </button>

        <CarouselContent className="ml-0">
          {testimonials.map((currentTestimonial, index) => (
            <CarouselItem
              key={index}
              className="basis-full pl-0"
            >
              <div className="relative px-[env(safe-area-inset-left)] pt-10 pb-[116px] sm:pt-[71px] sm:pb-[114px] md:pt-[86px] md:pb-[129px] lg:pt-[103px] lg:pb-[146px]">
                <div className="container mx-auto">
                  <figure
                    className={cn(
                      "mx-auto flex min-h-[240px] max-w-[602px] flex-col items-center rounded-xl p-5 text-center",
                      "sm:min-h-[260px] sm:p-[30px] md:h-[300px] md:min-h-0 lg:max-w-[632px] xl:max-w-[800px] xl:h-[325px]",
                      "bg-card",
                      "shadow-[0_40px_80px_-20px_rgba(58,98,224,0.22),0_16px_32px_-12px_rgba(58,98,224,0.14),0_0_0_1px_rgba(58,98,224,0.06)]",
                    )}
                  >
                    <img
                      src="/images/quote-mark.svg"
                      alt=""
                      width={66}
                      height={66}
                      className="inline-block w-[44px] sm:w-[56px] md:w-[66px]"
                    />
                    <blockquote className="mx-auto mt-3 max-w-[550px] text-[15px] leading-snug tracking-tighter text-foreground sm:mt-4 sm:text-[17px] md:mt-[21px] md:max-w-[520px] md:text-[20px] md:leading-normal lg:mt-[35px] lg:max-w-[655px] lg:text-[24px]">
                      {currentTestimonial.content}
                    </blockquote>
                    {(currentTestimonial.name || currentTestimonial.role) && (
                      <figcaption className="mt-auto pt-5 text-xs tracking-tight text-muted-foreground">
                        <span className="font-semibold text-foreground">
                          {currentTestimonial.name}
                        </span>
                        {currentTestimonial.role && (
                          <span> — {currentTestimonial.role}</span>
                        )}
                      </figcaption>
                    )}
                  </figure>
                </div>
              </div>
            </CarouselItem>
          ))}
        </CarouselContent>

        <button
          type="button"
          aria-label="Next testimonial"
          onClick={() => api?.scrollNext()}
          className="absolute top-[44%] right-1/2 z-10 hidden translate-x-[352px] items-center justify-center rounded-full outline-none md:flex lg:top-[41%] lg:right-[42%] lg:translate-x-[372px] xl:right-1/2 xl:translate-x-[464px]"
        >
          <ArrowButton direction="next" />
        </button>

        <ul className="absolute bottom-[60px] left-0 z-10 flex w-full items-center justify-center gap-0 md:bottom-[60px] lg:bottom-[85px]">
          {testimonials.map((_, index) => (
            <li key={index} className="m-0 w-[17px]">
              <button
                type="button"
                aria-label={`Go to testimonial ${index + 1}`}
                onClick={() => api?.scrollTo(index)}
                className="relative flex h-[34px] w-[17px] items-center justify-center outline-none"
              >
                <span
                  className={cn(
                    "block h-[9px] w-[9px] rounded-full transition-colors",
                    selectedIndex === index
                      ? "bg-muted-foreground"
                      : "bg-border",
                  )}
                />
              </button>
            </li>
          ))}
        </ul>
      </Carousel>
    </section>
  );
};

const ArrowButton = ({ direction }: { direction: "prev" | "next" }) => (
  <div
    aria-hidden="true"
    className={cn(
      "relative flex h-8 w-8 shrink-0 items-center justify-center rounded-full",
      "bg-gradient-to-b from-white to-[#e7edfe]",
      "shadow-[0_2px_6px_rgba(58,98,224,0.18),0_1px_2px_rgba(58,98,224,0.12),inset_0_0_0_1px_rgba(255,255,255,0.6)]",
      "before:absolute before:inset-px before:rounded-full before:bg-gradient-to-b before:from-[#f3f6fe] before:to-[#e2e9fd]",
    )}
  >
    <ArrowIcon
      className={cn(
        "relative z-10 h-5 w-5 text-foreground",
        direction === "prev" && "rotate-180",
      )}
    />
  </div>
);

const ArrowIcon = ({ className }: { className?: string }) => (
  <svg
    className={className}
    xmlns="http://www.w3.org/2000/svg"
    fill="none"
    viewBox="0 0 20 20"
  >
    <path
      stroke="currentColor"
      strokeLinecap="round"
      strokeLinejoin="round"
      strokeWidth="1.4"
      d="m9 4 6 6-6 6"
    />
  </svg>
);

export { Testimonial28 };
