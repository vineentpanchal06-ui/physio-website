"use client";

import { useEffect, useRef, useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import {
  ArrowRight,
  CheckCircle2,
  Loader2,
  MessageCircle,
  Phone,
} from "lucide-react";

import { phoneLink, site, whatsappLink } from "@/content/site";
import { Button, ButtonLink } from "@/components/ui/Button";
import {
  enquirySchema,
  type EnquiryInput,
  type EnquiryOutput,
} from "../../lib/validation";

const defaultValues: EnquiryInput = {
  name: "",
  phone: "",
  locality: "",
  preferredDate: "",
  preferredTime: "",
  consent: false,
  website: "",
  startedAt: 0,
  pageUrl: "",
  referrer: "",
  utm: {},
};

const controlClass =
  "h-12 w-full rounded-xl border border-slate-200 bg-white px-4 text-base text-ink shadow-sm outline-none transition placeholder:text-slate-500 focus:border-brand-500 focus:ring-4 focus:ring-brand-100";

type SubmittedEnquiry = {
  name: string;
  phone: string;
  locality: string;
  preferredDate: string;
  preferredTime: string;
};

function readUtm() {
  const params = new URLSearchParams(window.location.search);
  const read = (key: string, maxLength: number) => {
    const value = params.get(key);
    return value ? value.slice(0, maxLength) : undefined;
  };

  return {
    source: read("utm_source", 100),
    medium: read("utm_medium", 100),
    campaign: read("utm_campaign", 150),
    content: read("utm_content", 150),
    term: read("utm_term", 150),
  };
}

export function EnquiryForm() {
  const [submitted, setSubmitted] = useState<SubmittedEnquiry | null>(null);
  const [serverError, setServerError] = useState<string | null>(null);
  const [today, setToday] = useState("");
  const submissionInProgress = useRef(false);

  const {
    register,
    handleSubmit,
    reset,
    setValue,
    formState: { errors, isSubmitting },
  } = useForm<EnquiryInput, unknown, EnquiryOutput>({
    resolver: zodResolver(enquirySchema),
    defaultValues,
    mode: "onTouched",
  });
  // Record when the form was ready. Used by the API as a simple time trap.
  // This runs after hydration, so prerendering never reads the clock.
  useEffect(() => {
    setValue("startedAt", Date.now());
    const now = new Date();
    setToday(
      [
        now.getFullYear(),
        String(now.getMonth() + 1).padStart(2, "0"),
        String(now.getDate()).padStart(2, "0"),
      ].join("-"),
    );
  }, [setValue]);

  const onSubmit = async (values: EnquiryOutput) => {
    if (submissionInProgress.current) return;

    submissionInProgress.current = true;
    setServerError(null);

    try {
      const payload: EnquiryInput = {
        name: values.name,
        phone: values.phone,
        locality: values.locality,
        preferredDate: values.preferredDate,
        preferredTime: values.preferredTime,
        consent: values.consent,
        website: values.website,
        startedAt: values.startedAt,
        pageUrl: window.location.href.slice(0, 500),
        referrer: document.referrer.slice(0, 500),
        utm: readUtm(),
      };

      const response = await fetch("/api/enquiry", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });

      const body = (await response.json().catch(() => null)) as {
        message?: string;
      } | null;

      if (!response.ok) {
        throw new Error(
          body?.message ??
            "We could not send your enquiry. Please call or WhatsApp us instead.",
        );
      }

      setSubmitted({
        name: values.name,
        phone: values.phone,
        locality: values.locality,
        preferredDate: values.preferredDate,
        preferredTime: values.preferredTime,
      });
      reset(defaultValues);

      const whatsappMessage = [
        "New Home Physiotherapy Enquiry",
        "",
        `Patient Name: ${values.name}`,
        `Mobile Number: ${values.phone}`,
        `Area / Locality: ${values.locality}`,
        `Preferred Date: ${values.preferredDate}`,
        `Preferred Time: ${values.preferredTime}`,
        "",
        "Please contact this patient for a home physiotherapy appointment.",
      ].join("\n");

      window.open(
        whatsappLink(whatsappMessage),
        "_blank",
        "noopener,noreferrer",
      );
    } catch (error) {
      setServerError(
        error instanceof Error
          ? error.message
          : "We could not send your enquiry. Please call or WhatsApp us instead.",
      );
    } finally {
      submissionInProgress.current = false;
    }
  };

  if (submitted) {
    const firstName = submitted.name.trim().split(/\s+/)[0] || "there";
    const whatsappMessage = [
      "New Home Physiotherapy Enquiry",
      "",
      `Patient Name: ${submitted.name}`,
      `Mobile Number: ${submitted.phone}`,
      `Area / Locality: ${submitted.locality}`,
      `Preferred Date: ${submitted.preferredDate}`,
      `Preferred Time: ${submitted.preferredTime}`,
      "",
      "Please contact this patient for a home physiotherapy appointment.",
    ].join("\n");

    return (
      <div
        role="status"
        aria-live="polite"
        className="rounded-2xl border border-emerald-200 bg-emerald-50 p-5"
      >
        <div className="flex items-start gap-3">
          <CheckCircle2
            className="mt-0.5 h-6 w-6 shrink-0 text-emerald-600"
            aria-hidden="true"
          />
          <div>
            <h3 className="text-lg font-bold text-ink">
              Thank you, {firstName}.
            </h3>
            <p className="mt-1 text-sm leading-6 text-slate-600">
              Your enquiry has been received. We will call you on{" "}
              <span className="font-semibold text-ink">{submitted.phone}</span>{" "}
              to confirm a suitable time.
            </p>
          </div>
        </div>

        <div className="mt-4 grid gap-2">
          <ButtonLink
            href={whatsappLink(whatsappMessage)}
            variant="whatsapp"
            fullWidth
          >
            <MessageCircle className="h-4 w-4" aria-hidden="true" />
            Send details on WhatsApp
          </ButtonLink>
          <ButtonLink href={phoneLink} variant="outline" fullWidth>
            <Phone className="h-4 w-4" aria-hidden="true" />
            Call {site.phoneDisplay}
          </ButtonLink>
        </div>

        <button
          type="button"
          onClick={() => {
            setSubmitted(null);
            setServerError(null);
            reset({ ...defaultValues, startedAt: Date.now() });
            window.setTimeout(() => {
              document.getElementById("enquiry-name")?.focus();
            }, 0);
          }}
          className="mt-4 w-full text-center text-sm font-semibold text-brand-700 underline-offset-4 hover:underline"
        >
          Send another enquiry
        </button>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit(onSubmit)} noValidate className="mt-5">
      <div className="grid gap-4 sm:grid-cols-2">
        <div className="min-w-0">
          <label
            htmlFor="enquiry-name"
            className="mb-1.5 block text-sm font-semibold text-ink"
          >
            Full Name
          </label>
          <input
            id="enquiry-name"
            type="text"
            autoComplete="name"
            placeholder="Full name"
            className={controlClass}
            aria-invalid={Boolean(errors.name)}
            aria-describedby={errors.name ? "enquiry-name-error" : undefined}
            {...register("name")}
          />
          {errors.name ? (
            <p
              id="enquiry-name-error"
              className="mt-1.5 text-xs font-medium text-red-600"
            >
              {errors.name.message}
            </p>
          ) : null}
        </div>

        <div className="min-w-0">
          <label
            htmlFor="enquiry-phone"
            className="mb-1.5 block text-sm font-semibold text-ink"
          >
            Mobile number
          </label>
          <input
            id="enquiry-phone"
            type="tel"
            inputMode="tel"
            autoComplete="tel"
            placeholder="10-digit mobile"
            className={controlClass}
            aria-invalid={Boolean(errors.phone)}
            aria-describedby={errors.phone ? "enquiry-phone-error" : undefined}
            {...register("phone")}
          />
          {errors.phone ? (
            <p
              id="enquiry-phone-error"
              className="mt-1.5 text-xs font-medium text-red-600"
            >
              {errors.phone.message}
            </p>
          ) : null}
        </div>
      </div>
      <div className="mt-4">
        <label
          htmlFor="enquiry-locality"
          className="mb-1.5 block text-sm font-semibold text-ink"
        >
          Area / Locality
        </label>
        <input
          id="enquiry-locality"
          type="text"
          autoComplete="address-level2"
          placeholder="Enter your area or locality"
          className={controlClass}
          aria-invalid={Boolean(errors.locality)}
          aria-describedby={errors.locality ? "enquiry-locality-error" : undefined}
          {...register("locality")}
        />
        {errors.locality ? (
          <p
            id="enquiry-locality-error"
            className="mt-1.5 text-xs font-medium text-red-600"
          >
            {errors.locality.message}
          </p>
        ) : null}
      </div>

      <div className="mt-4 grid gap-4 sm:grid-cols-2">
        <div className="min-w-0">
          <label
            htmlFor="enquiry-preferred-date"
            className="mb-1.5 block text-sm font-semibold text-ink"
          >
            Preferred Date
          </label>
          <input
            id="enquiry-preferred-date"
            type="date"
            min={today}
            className={controlClass}
            aria-invalid={Boolean(errors.preferredDate)}
            aria-describedby={
              errors.preferredDate ? "enquiry-date-error" : undefined
            }
            {...register("preferredDate")}
          />
          {errors.preferredDate ? (
            <p
              id="enquiry-date-error"
              className="mt-1.5 text-xs font-medium text-red-600"
            >
              {errors.preferredDate.message}
            </p>
          ) : null}
        </div>

        <div className="min-w-0">
          <label
            htmlFor="enquiry-preferred-time"
            className="mb-1.5 block text-sm font-semibold text-ink"
          >
            Preferred Time
          </label>
          <input
            id="enquiry-preferred-time"
            type="time"
            step={60}
            className={controlClass}
            aria-invalid={Boolean(errors.preferredTime)}
            aria-describedby={
              errors.preferredTime ? "enquiry-time-error" : undefined
            }
            {...register("preferredTime")}
          />
          {errors.preferredTime ? (
            <p
              id="enquiry-time-error"
              className="mt-1.5 text-xs font-medium text-red-600"
            >
              {errors.preferredTime.message}
            </p>
          ) : null}
        </div>
      </div>

      <div className="mt-4">
        <label className="flex items-start gap-3 text-sm leading-6 text-slate-600">
          <input
            type="checkbox"
            className="mt-0.5 h-5 w-5 shrink-0 rounded border-slate-300 accent-brand-600"
            aria-invalid={Boolean(errors.consent)}
            aria-describedby={
              errors.consent ? "enquiry-consent-error" : undefined
            }
            {...register("consent")}
          />
          <span>
            I agree to be contacted by phone or WhatsApp about this enquiry. My
            details will only be used to respond to me.
          </span>
        </label>
        {errors.consent ? (
          <p
            id="enquiry-consent-error"
            className="mt-1.5 text-xs font-medium text-red-600"
          >
            {errors.consent.message}
          </p>
        ) : null}
      </div>

      <div
        className="absolute -left-[9999px] top-auto h-px w-px overflow-hidden"
        aria-hidden="true"
      >
        <label htmlFor="enquiry-website">Website</label>
        <input
          id="enquiry-website"
          type="text"
          tabIndex={-1}
          autoComplete="off"
          {...register("website")}
        />
      </div>

      {serverError ? (
        <div
          role="alert"
          className="mt-4 rounded-xl border border-red-200 bg-red-50 p-3 text-sm leading-6 text-red-700"
        >
          {serverError}
          <div className="mt-2 flex flex-wrap gap-x-4 gap-y-1 text-xs font-bold">
            <a href={phoneLink} className="underline underline-offset-4">
              Call {site.phoneDisplay}
            </a>
            <a
              href={whatsappLink()}
              target="_blank"
              rel="noopener noreferrer"
              className="underline underline-offset-4"
            >
              Message on WhatsApp
            </a>
          </div>
        </div>
      ) : null}

      <Button
        type="submit"
        size="lg"
        fullWidth
        disabled={isSubmitting}
        className="mt-5"
      >
        {isSubmitting ? (
          <>
            <Loader2 className="h-4 w-4 animate-spin" aria-hidden="true" />
            Sending enquiry…
          </>
        ) : (
          <>
            Request a home visit
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </>
        )}
      </Button>

      <p className="mt-3 text-center text-xs leading-5 text-slate-500">
        No referral is usually needed. We will confirm availability before
        booking.
      </p>
    </form>
  );
}
