"use client";

import { useEffect, useState } from "react";
import { useForm, useWatch } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import {
  ArrowRight,
  CheckCircle2,
  ChevronDown,
  Loader2,
  MessageCircle,
  Phone,
} from "lucide-react";

import { areaOptions, getAreaLabel } from "@/content/areas";
import { localitiesByArea } from "@/content/localities";
import { serviceOptions, getServiceLabel } from "@/content/services";
import { phoneLink, site, whatsappLink } from "@/content/site";
import { Button, ButtonLink } from "@/components/ui/Button";
import {
  enquirySchema,
  type EnquiryInput,
  type EnquiryOutput,
} from "@/lib/validation";

const defaultValues: EnquiryInput = {
  name: "",
  phone: "",
  service: "",
  area: "",
  locality: "",
  preferredDate: "",
  preferredTime: "",
  message: "",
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
  service: string;
  area: string;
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

  const {
    register,
    handleSubmit,
    reset,
    setValue,
    control,
    clearErrors,
    formState: { errors, isSubmitting },
  } = useForm<EnquiryInput, unknown, EnquiryOutput>({
    resolver: zodResolver(enquirySchema),
    defaultValues,
    mode: "onTouched",
  });
  const selectedArea = useWatch({ control, name: "area" });
  const localityOptions = localitiesByArea[selectedArea] ?? [];

  // Record when the form was ready. Used by the API as a simple time trap.
  // This runs after hydration, so prerendering never reads the clock.
  useEffect(() => {
    setValue("startedAt", Date.now());
  }, [setValue]);

  useEffect(() => {
    const now = new Date();
    const localDate = [
      now.getFullYear(),
      String(now.getMonth() + 1).padStart(2, "0"),
      String(now.getDate()).padStart(2, "0"),
    ].join("-");
    setToday(localDate);
  }, []);

  const onSubmit = async (values: EnquiryOutput) => {
    setServerError(null);

    try {
      const response = await fetch("/api/enquiry", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          ...values,
          startedAt: values.startedAt ?? undefined,
          pageUrl: window.location.href.slice(0, 500),
          referrer: document.referrer.slice(0, 500),
          utm: readUtm(),
        }),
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
        service: values.service,
        area: values.area,
        locality: values.locality,
        preferredDate: values.preferredDate,
        preferredTime: values.preferredTime,
      });
      reset(defaultValues);
    } catch (error) {
      setServerError(
        error instanceof Error
          ? error.message
          : "We could not send your enquiry. Please call or WhatsApp us instead.",
      );
    }
  };

  if (submitted) {
    const firstName = submitted.name.trim().split(/\s+/)[0] || "there";
    const followUpMessage = [
      "Hi, I have just sent an enquiry through your website.",
      `Name: ${submitted.name}`,
      `Phone: ${submitted.phone}`,
      `Service: ${getServiceLabel(submitted.service)}`,
      `City: ${getAreaLabel(submitted.area)}`,
      `Locality / Sector: ${submitted.locality}`,
      ...(submitted.preferredDate
        ? [`Preferred date: ${submitted.preferredDate}`]
        : []),
      ...(submitted.preferredTime
        ? [`Preferred time: ${submitted.preferredTime}`]
        : []),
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
            href={whatsappLink(followUpMessage)}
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
            Your name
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

        <div className="min-w-0">
          <label
            htmlFor="enquiry-service"
            className="mb-1.5 block text-sm font-semibold text-ink"
          >
            What do you need help with?
          </label>
          <div className="relative">
            <select
              id="enquiry-service"
              className={`${controlClass} appearance-none pr-10`}
              aria-invalid={Boolean(errors.service)}
              aria-describedby={
                errors.service ? "enquiry-service-error" : undefined
              }
              {...register("service")}
            >
              <option value="">Select a service</option>
              {serviceOptions.map((option) => (
                <option key={option.value} value={option.value}>
                  {option.label}
                </option>
              ))}
            </select>
            <ChevronDown
              className="pointer-events-none absolute right-3 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-500"
              aria-hidden="true"
            />
          </div>
          {errors.service ? (
            <p
              id="enquiry-service-error"
              className="mt-1.5 text-xs font-medium text-red-600"
            >
              {errors.service.message}
            </p>
          ) : null}
        </div>

        <div className="min-w-0">
          <label
            htmlFor="enquiry-area"
            className="mb-1.5 block text-sm font-semibold text-ink"
          >
            City
          </label>
          <div className="relative">
            <select
              id="enquiry-area"
              className={`${controlClass} appearance-none pr-10`}
              aria-invalid={Boolean(errors.area)}
              aria-describedby={errors.area ? "enquiry-area-error" : undefined}
              {...register("area", {
                onChange: () => {
                  setValue("locality", "");
                  clearErrors("locality");
                },
              })}
            >
              <option value="">Select city</option>
              {areaOptions.map((option) => (
                <option key={option.value} value={option.value}>
                  {option.label}
                </option>
              ))}
            </select>
            <ChevronDown
              className="pointer-events-none absolute right-3 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-500"
              aria-hidden="true"
            />
          </div>
          {errors.area ? (
            <p
              id="enquiry-area-error"
              className="mt-1.5 text-xs font-medium text-red-600"
            >
              {errors.area.message}
            </p>
          ) : null}
        </div>

        <div className="min-w-0">
          <label
            htmlFor="enquiry-locality"
            className="mb-1.5 block text-sm font-semibold text-ink"
          >
            Area / Locality
          </label>
          <div className="relative">
            <select
              id="enquiry-locality"
              className={`${controlClass} appearance-none pr-10`}
              disabled={!selectedArea}
              aria-invalid={Boolean(errors.locality)}
              aria-describedby={
                errors.locality ? "enquiry-locality-error" : undefined
              }
              {...register("locality")}
            >
              <option value="">
                {selectedArea
                  ? "Select area / locality"
                  : "Select a city first"}
              </option>
              {localityOptions.map((locality) => (
                <option key={locality} value={locality}>
                  {locality}
                </option>
              ))}
            </select>
            <ChevronDown
              className="pointer-events-none absolute right-3 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-500"
              aria-hidden="true"
            />
          </div>
          {errors.locality ? (
            <p
              id="enquiry-locality-error"
              className="mt-1.5 text-xs font-medium text-red-600"
            >
              {errors.locality.message}
            </p>
          ) : null}
        </div>
      </div>

      <div className="mt-4 grid gap-4 sm:grid-cols-2">
        <div className="min-w-0">
          <label
            htmlFor="enquiry-preferred-date"
            className="mb-1.5 block text-sm font-semibold text-ink"
          >
            Preferred date
          </label>
          <input
            id="enquiry-preferred-date"
            type="date"
            min={today}
            className={controlClass}
            aria-invalid={Boolean(errors.preferredDate)}
            aria-describedby={errors.preferredDate ? "enquiry-date-error" : undefined}
            {...register("preferredDate")}
          />
          {errors.preferredDate ? (
            <p id="enquiry-date-error" className="mt-1.5 text-xs font-medium text-red-600">
              {errors.preferredDate.message}
            </p>
          ) : null}
        </div>

        <div className="min-w-0">
          <label
            htmlFor="enquiry-preferred-time"
            className="mb-1.5 block text-sm font-semibold text-ink"
          >
            Preferred time
          </label>
        <div className="relative">
  <input
    id="enquiry-preferred-time"
    type="time"
    className={controlClass}
    aria-invalid={Boolean(errors.preferredTime)}
    aria-describedby={
      errors.preferredTime ? "enquiry-time-error" : undefined
    }
    {...register("preferredTime")}
  />
</div>
          
          {errors.preferredTime ? (
            <p id="enquiry-time-error" className="mt-1.5 text-xs font-medium text-red-600">
              {errors.preferredTime.message}
            </p>
          ) : null}
        </div>
      </div>

      <div className="mt-4">
        <label
          htmlFor="enquiry-message"
          className="mb-1.5 flex items-center justify-between gap-2 text-sm font-semibold text-ink"
        >
          <span>Anything we should know?</span>
          <span className="text-xs font-normal text-slate-500">Optional</span>
        </label>
        <textarea
          id="enquiry-message"
          rows={2}
          maxLength={500}
          placeholder="Briefly describe your concern or any other details."
          className={`${controlClass} h-auto min-h-[72px] resize-y py-3 leading-6`}
          {...register("message")}
        />
        {errors.message ? (
          <p className="mt-1.5 text-xs font-medium text-red-600">
            {errors.message.message}
          </p>
        ) : null}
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
