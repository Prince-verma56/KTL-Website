"use client";

import { Mail, Send } from "lucide-react";
import { useRef, useState, type FormEvent } from "react";
import { SectionReveal } from "@/components/animations/section-reveal";
import { Button } from "@/components/ui/button";
import { SectionHeading } from "@/components/ui/section-heading";
import { instagram } from "@/data/site";

type Status = "idle" | "invalid" | "not-connected";

const EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

/**
 * No mailing service is connected yet, so nothing is sent or stored and the
 * form says so. To go live, call the service in onSubmit once the address is
 * valid, and add a real success state.
 */
export function Newsletter() {
  const input = useRef<HTMLInputElement>(null);
  const [status, setStatus] = useState<Status>("idle");

  const onSubmit = (event: FormEvent) => {
    event.preventDefault();
    if (!EMAIL.test(input.current?.value.trim() ?? "")) {
      setStatus("invalid");
      input.current?.focus();
      return;
    }
    setStatus("not-connected");
  };

  return (
    <SectionReveal label="Newsletter" className="overflow-clip py-6 lg:py-8">
      <div className="panel-wrap">
        <div className="items-center gap-8 rounded-[2rem] bg-orange-soft px-7 py-10 lg:grid lg:grid-cols-[1fr_28rem] lg:gap-y-3 lg:px-12 lg:py-7 xl:grid-cols-[auto_1fr_30rem] xl:gap-12 xl:pl-20">
          <div className="flex items-center gap-6">
            <span data-fly className="block">
              <Send aria-hidden strokeWidth={1.3} className="size-14 rotate-6 fill-orange text-charcoal" />
            </span>
            <SectionHeading className="text-[2.125rem] leading-[1.05]" lines={["Stay in the", "Food Loop"]} />
          </div>
          <p data-up className="mt-5 max-w-[22rem] font-medium lg:mt-0 lg:max-xl:row-start-2 lg:max-xl:max-w-none xl:border-l-2 xl:border-charcoal/30 xl:py-3 xl:pl-8">
            Get updates on new items, special offers, and our launch in Mathura.
          </p>
          <div data-up className="lg:max-xl:row-span-2">
          <form
            onSubmit={onSubmit}
            noValidate
            className="mt-6 flex flex-col lg:mt-0 gap-3 sm:flex-row sm:gap-0 sm:rounded-full sm:bg-white sm:p-1.5 sm:has-[input:focus-visible]:ring-3 sm:has-[input:focus-visible]:ring-charcoal"
          >
            <label className="flex min-h-15 grow items-center gap-3 rounded-full bg-white px-6 text-charcoal max-sm:has-[input:focus-visible]:ring-3 max-sm:has-[input:focus-visible]:ring-charcoal sm:min-h-12">
              <Mail aria-hidden className="size-5.5 shrink-0" />
              <span className="sr-only">Email address</span>
              <input
                ref={input}
                // Password and mail extensions add attributes to email fields.
                suppressHydrationWarning
                type="email"
                name="email"
                autoComplete="email"
                placeholder="Enter your email"
                aria-invalid={status === "invalid"}
                aria-describedby="newsletter-status"
                onChange={() => setStatus("idle")}
                className="w-full min-w-0 bg-transparent py-3 shadow-none outline-none placeholder:text-muted"
              />
            </label>
            <Button type="submit" variant="primary">Notify Me</Button>
          </form>
          <p
            id="newsletter-status"
            role="status"
            className="mt-2.5 font-semibold text-charcoal empty:hidden lg:pl-6"
          >
            {status === "invalid" &&
              "Enter a full email address, like name@example.com."}
            {status === "not-connected" && (
              <>
                Sign-up isn’t open yet, so your email wasn’t saved. Follow{" "}
                <a
                  href={instagram.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="underline decoration-2 underline-offset-4"
                >
                  @ktlbites
                </a>{" "}
                for launch news.
              </>
            )}
          </p>
          </div>
        </div>
      </div>
    </SectionReveal>
  );
}
