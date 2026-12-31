"use client";

import {
  CircleNotchIcon,
  MapPinIcon,
  VideoCameraIcon,
  WarningCircleIcon,
} from "@phosphor-icons/react/ssr";
import Link from "next/link";
import { startTransition, useActionState, useState, type ReactNode } from "react";
import { submitClass } from "@/app/admin/actions";
import type { LiveFormat } from "@/lib/class-options";
import type { ScheduledClass } from "@/lib/classes";
import { classDates, formatMoney, formatTime } from "@/lib/format-date";
import { adminButton, adminCard, adminField, adminLabel } from "./styles";

export type CourseChoice = {
  slug: string;
  title: string;
  formats: { format: LiveFormat; price: number }[];
};

const formatInfo = {
  livestream: { label: "Livestream", hint: "Live on Zoom", icon: VideoCameraIcon },
  classroom: { label: "Classroom", hint: "At a location", icon: MapPinIcon },
};

export function ClassForm({
  courses,
  current,
  isEdit,
}: {
  courses: CourseChoice[];
  current?: ScheduledClass;
  isEdit: boolean;
}) {
  const [state, action, pending] = useActionState(submitClass, {});
  const [values, setValues] = useState({
    courseSlug: current?.courseSlug ?? "",
    format: (current?.format ?? "classroom") as LiveFormat,
    startDate: current?.startDate ?? "",
    endDate: current?.endDate ?? "",
    pauseAfter: current?.pauseAfter ?? "",
    resumeOn: current?.resumeOn ?? "",
    startTime: current?.startTime ?? "09:00",
    endTime: current?.endTime ?? "17:00",
    location: current?.location ?? "",
    zoomLink: current?.zoomLink ?? "",
    price: current ? String(current.price) : "",
    notes: current?.notes ?? "",
  });
  const [published, setPublished] = useState(isEdit && Boolean(current?.published));

  const course = courses.find((item) => item.slug === values.courseSlug);
  const isZoom = values.format === "livestream";

  const set = (name: keyof typeof values) => ({
    name,
    value: values[name],
    onChange: (event: { target: { value: string } }) =>
      setValues((old) => ({ ...old, [name]: event.target.value })),
  });

  /** Picking a course or class type fills in the catalog price. */
  function choose(courseSlug: string, format: LiveFormat) {
    const next = courses.find((item) => item.slug === courseSlug);
    const match = next?.formats.find((f) => f.format === format) ?? next?.formats[0];
    setValues((old) => ({
      ...old,
      courseSlug,
      format: match?.format ?? format,
      price: match?.price ? String(match.price) : "",
    }));
  }

  return (
    <form
      action={action}
      onSubmit={(event) => {
        event.preventDefault();
        const data = new FormData(event.currentTarget);
        startTransition(() => action(data));
      }}
      className="mt-6 grid items-start gap-6 xl:grid-cols-[minmax(0,1fr)_19rem]"
    >
      {isEdit && current ? <input type="hidden" name="id" value={current.id} /> : null}

      <div className="space-y-5">
        <Section title="Course" text="What are you teaching, and how?">
          <label className={`${adminLabel} sm:col-span-2`}>
            Course
            <select
              required
              name="courseSlug"
              value={values.courseSlug}
              onChange={(event) => choose(event.target.value, values.format)}
              className={adminField}
            >
              <option value="">Choose a course</option>
              {courses.map((item) => (
                <option key={item.slug} value={item.slug}>
                  {item.title}
                </option>
              ))}
            </select>
          </label>
          <fieldset className="sm:col-span-2">
            <legend className={adminLabel}>Class type</legend>
            <div className="mt-1.5 grid grid-cols-2 gap-3">
              {(["classroom", "livestream"] as const).map((format) => {
                const { label, hint, icon: Icon } = formatInfo[format];
                const offered = !course || course.formats.some((f) => f.format === format);
                return (
                  <label
                    key={format}
                    className="flex cursor-pointer items-center gap-3 rounded-lg border border-[#d3dbe4] p-3 transition has-[:checked]:border-brand has-[:checked]:bg-brand/5 has-[:checked]:ring-1 has-[:checked]:ring-brand has-[:disabled]:cursor-not-allowed has-[:disabled]:opacity-40 has-[:focus-visible]:outline has-[:focus-visible]:outline-2 has-[:focus-visible]:outline-accent"
                  >
                    <input
                      type="radio"
                      name="format"
                      value={format}
                      checked={values.format === format}
                      disabled={!offered}
                      onChange={() => choose(values.courseSlug, format)}
                      className="sr-only"
                    />
                    <Icon size={22} className="shrink-0 text-brand" aria-hidden />
                    <span>
                      <span className="block text-sm font-bold text-ink">{label}</span>
                      <span className="block text-xs text-muted">{hint}</span>
                    </span>
                  </label>
                );
              })}
            </div>
          </fieldset>
        </Section>

        <Section title="Schedule" text="All times are Eastern Time.">
          <label className={adminLabel}>
            Start date
            <input type="date" required {...set("startDate")} className={adminField} />
          </label>
          <label className={adminLabel}>
            End date <Optional />
            <input type="date" min={values.startDate} {...set("endDate")} className={adminField} />
          </label>
          <label className={adminLabel}>
            Break: last day before it <Optional />
            <input type="date" min={values.startDate} max={values.endDate} {...set("pauseAfter")} className={adminField} />
          </label>
          <label className={adminLabel}>
            Break: classes resume <Optional />
            <input type="date" min={values.pauseAfter} max={values.endDate} {...set("resumeOn")} className={adminField} />
          </label>
          <label className={adminLabel}>
            Start time
            <input type="time" required {...set("startTime")} className={adminField} />
          </label>
          <label className={adminLabel}>
            End time
            <input type="time" required {...set("endTime")} className={adminField} />
          </label>
        </Section>

        <Section
          title={isZoom ? "Zoom" : "Location"}
          text={isZoom ? "The link is never shown on the public site." : "Where students should come."}
        >
          {isZoom ? (
            <label className={`${adminLabel} sm:col-span-2`}>
              Zoom link <Optional />
              <input type="url" placeholder="https://zoom.us/j/..." {...set("zoomLink")} className={adminField} />
              <input type="hidden" name="location" value="" />
            </label>
          ) : (
            <label className={`${adminLabel} sm:col-span-2`}>
              Address or room <Optional />
              <input placeholder="Room, street, city" {...set("location")} className={adminField} />
              <input type="hidden" name="zoomLink" value="" />
            </label>
          )}
        </Section>

        <Section title="Price" text="The price comes from the catalog. Change it if needed.">
          <label className={adminLabel}>
            Price (USD)
            <input type="number" required min={0} step="0.01" placeholder="0.00" {...set("price")} className={adminField} />
          </label>
          <label className={`${adminLabel} sm:col-span-2`}>
            Private notes <Optional />
            <textarea rows={3} {...set("notes")} className={`${adminField} !h-auto py-2.5`} />
          </label>
        </Section>
      </div>

      <aside className="space-y-4 xl:sticky xl:top-6">
        <div className={`${adminCard} p-5`}>
          <p className="text-xs font-bold uppercase tracking-wider text-muted">Preview</p>
          <p className="mt-3 font-bold leading-snug text-ink">
            {course?.title ?? "Choose a course"}
          </p>
          <dl className="mt-3 space-y-2 text-sm">
            <Row label="Type" value={formatInfo[values.format].label} />
            <Row
              label="Dates"
              value={
                values.startDate
                  ? classDates({ ...values, endDate: values.endDate || values.startDate })
                  : "Not set"
              }
            />
            <Row
              label="Time"
              value={
                values.startTime && values.endTime
                  ? `${formatTime(values.startTime)} to ${formatTime(values.endTime)}`
                  : "Not set"
              }
            />
            <Row label="Price" value={formatMoney(Number(values.price))} />
          </dl>

          <label className="mt-5 flex cursor-pointer items-center justify-between gap-3 border-t border-[#e3e8ee] pt-4">
            <span>
              <span className="block text-sm font-bold text-ink">Publish</span>
              <span className="block text-xs text-muted">
                {published ? "Ready for the public schedule" : "Saved as a draft"}
              </span>
            </span>
            <input
              type="checkbox"
              role="switch"
              name="published"
              checked={published}
              onChange={(event) => setPublished(event.target.checked)}
              className="peer sr-only"
            />
            <span
              aria-hidden
              className="relative h-6 w-11 shrink-0 rounded-full bg-[#c5ced8] transition after:absolute after:left-0.5 after:top-0.5 after:size-5 after:rounded-full after:bg-white after:shadow after:transition peer-checked:bg-brand peer-checked:after:translate-x-5 peer-focus-visible:outline peer-focus-visible:outline-2 peer-focus-visible:outline-offset-2 peer-focus-visible:outline-accent"
            />
          </label>
        </div>

        {state.error ? (
          <p role="alert" className="flex items-start gap-2 rounded-lg border border-danger/25 bg-danger/5 p-3 text-sm font-semibold text-danger">
            <WarningCircleIcon size={18} weight="fill" className="shrink-0" aria-hidden />
            {state.error}
          </p>
        ) : null}

        <div className="flex gap-2">
          <button type="submit" disabled={pending} className={`${adminButton.primary} flex-1`}>
            {pending ? <CircleNotchIcon size={18} className="animate-spin" aria-hidden /> : null}
            {pending ? "Saving..." : isEdit ? "Save changes" : "Add class"}
          </button>
          <Link href="/admin" className={adminButton.secondary}>
            Cancel
          </Link>
        </div>
      </aside>
    </form>
  );
}

function Section({ title, text, children }: { title: string; text: string; children: ReactNode }) {
  return (
    <section className={`${adminCard} p-5 sm:p-6`}>
      <h2 className="font-bold text-ink">{title}</h2>
      <p className="text-sm text-muted">{text}</p>
      <div className="mt-4 grid gap-4 sm:grid-cols-2">{children}</div>
    </section>
  );
}

function Optional() {
  return <span className="font-normal text-muted">(optional)</span>;
}

function Row({ label, value }: { label: string; value: string }) {
  return (
    <div className="flex justify-between gap-3">
      <dt className="text-muted">{label}</dt>
      <dd className="text-right font-semibold text-ink">{value}</dd>
    </div>
  );
}
