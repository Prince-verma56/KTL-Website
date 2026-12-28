"use client";

import { Mail } from "lucide-react";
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
    <SectionReveal label="Newsletter" className="bg-orange py-14 text-white lg:py-28">
      <div className="wrap items-center gap-x-16 lg:grid lg:grid-cols-[1fr_35rem]">
        <SectionHeading lines={["Stay in the", "Food Loop"]} />
        <div data-up className="mt-5 max-w-140 lg:mt-0">
          <p className="text-[1.1875rem] leading-snug font-bold">
            Get updates on new items, special offers, and our launch in Mathura.
          </p>
          <form
            onSubmit={onSubmit}
            noValidate
            className="mt-6 flex flex-col gap-3 sm:flex-row sm:gap-0 sm:rounded-full sm:bg-white sm:p-2 sm:has-[input:focus-visible]:ring-3 sm:has-[input:focus-visible]:ring-charcoal"
          >
            <label className="flex min-h-15 grow items-center gap-3 rounded-full bg-white px-6 text-charcoal max-sm:has-[input:focus-visible]:ring-3 max-sm:has-[input:focus-visible]:ring-charcoal sm:min-h-14">
              <Mail aria-hidden className="size-5.5 shrink-0" />
              <span className="sr-only">Email address</span>
              <input
                ref={input}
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
            <Button type="submit">Notify Me</Button>
          </form>
          <p
            id="newsletter-status"
            role="status"
            className="mt-3 min-h-6 font-bold text-charcoal"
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
    </SectionReveal>
  );
}
