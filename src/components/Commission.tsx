"use client";

import { AnimatePresence, motion } from "framer-motion";
import Image from "next/image";
import Link from "next/link";
import { Check, ChevronDown, Download } from "lucide-react";
import { useState, type FormEvent } from "react";
import { useCollection } from "./Providers";
import { SaveButton } from "./Collection";
import { Reveal } from "./Reveal";
import { TextReveal } from "./TextReveal";
import { brand, commission } from "@/data/studio-content";
import { ease } from "@/lib/motion";

type Status = "idle" | "sending" | "done" | "error";

const FIELD =
  "peer mt-2 w-full rounded-xl border border-hairline bg-obsidian px-4 py-3.5 text-base text-ink placeholder:text-ink-3 transition-colors duration-300 focus:border-deep focus:outline-none focus-visible:outline-none";
const LABEL = "mono-label block text-ink-2";

export function Commission({ standalone = false }: { standalone?: boolean }) {
  const Title = standalone ? "h1" : "h2";
  const sectionId = standalone ? "contact" : "commission";
  const [status, setStatus] = useState<Status>("idle");
  const { saved } = useCollection();
  const references = saved.map(project => project.name).join(", ");
  const [preview, setPreview] = useState("");
  const brief = preview + (references ? "\nInspiration: " + references : "");

  async function onSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = e.currentTarget;
    const data = Object.fromEntries(new FormData(form).entries());
    setStatus("sending");
    try {
      if (brand.inquiryEndpoint) {
        const res = await fetch(brand.inquiryEndpoint, {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ ...data, references }),
        });
        if (!res.ok) throw new Error(String(res.status));
      } else {
        setPreview(
          [
            "Atrium: Project brief",
            String(data.name),
            String(data.email),
            String(data.projectType),
            data.area && data.area + " m²",
            data.note,
          ]
            .filter(Boolean)
            .join("\n"),
        );
        setStatus("idle");
        return;
      }

      setStatus("done");
      form.reset();
    } catch {
      setStatus("error");
    }
  }

  return (
    <section id={sectionId} className="relative isolate bg-deep" aria-labelledby={sectionId + "-h"}>
      <Image src="/images/ledge.webp" alt="" fill sizes="100vw" quality={90} className="-z-20 object-cover object-center" />
      <div aria-hidden className="contact-shade absolute inset-0 -z-10" />
      <div className="mx-auto grid max-w-[1320px] items-center gap-12 px-6 py-20 md:px-10 md:py-28 lg:grid-cols-[1fr_1.05fr] lg:gap-20">
        {/* Left */}
        <Reveal className="text-light">
          <p className="mono-label inline-flex">{commission.eyebrow}</p>
          <TextReveal
            as={Title}
            id={sectionId + "-h"}
            className="font-display-tight mt-5 text-[clamp(2.6rem,5.4vw,5rem)] font-medium text-light"
          >
            {commission.headline}
          </TextReveal>

          <dl className="mt-10 max-w-md border-t border-white/30 [overflow-wrap:anywhere]">
            <div className="grid sm:grid-cols-[7rem_1fr] gap-1 sm:gap-4 border-b border-white/30 py-4">
              <dt className="mono-label text-light/80">EMAIL</dt>
              <dd>
                <a href={`mailto:${brand.email}`} className="underline underline-offset-4 hover:text-mustard">
                  {brand.email}
                </a>
              </dd>
            </div>
            <div className="grid sm:grid-cols-[7rem_1fr] gap-1 sm:gap-4 border-b border-white/30 py-4">
              <dt className="mono-label text-light/80">STUDIO</dt>
              <dd>Bangkok, Thailand</dd>
            </div>
            <div className="grid sm:grid-cols-[7rem_1fr] items-center gap-1 sm:gap-4 border-b border-white/30 py-4">
              <dt className="mono-label text-light/80">HOURS</dt>
              <dd>{brand.hours}</dd>
            </div>
          </dl>
        </Reveal>

        {/* Right: form */}
        <Reveal delay={0.1}>
          <div aria-live="polite">
            <AnimatePresence mode="wait" initial={false}>
              {status === "done" ? (
                <motion.div
                  key="done"
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0 }}
                  transition={{ duration: 0.6, ease }}
                  className="rounded-3xl bg-light p-8 ring-1 ring-hairline md:p-10"
                >
                  <Check size={22} strokeWidth={1.25} className="text-mustard" aria-hidden />
                  <h3 className="font-display-tight mt-6 text-3xl font-medium text-ink">Inquiry received.</h3>
                  <p className="mt-3 max-w-[44ch] text-ink-2">
                    Thank you. A studio principal will reply within {brand.responseSla.toLowerCase()}.
                  </p>
                  <button
                    type="button"
                    onClick={() => setStatus("idle")}
                    className="mono-label mt-10 rounded-full border border-deep px-6 py-3 text-ink transition-colors hover:bg-deep hover:text-obsidian"
                  >
                    SEND ANOTHER BRIEF
                  </button>
                </motion.div>
              ) : (
                <motion.form
                  key="form"
                  onSubmit={onSubmit}
                  onChange={() => setPreview("")}
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  transition={{ duration: 0.4, ease }}
                  className="grid gap-x-5 gap-y-6 rounded-3xl bg-light p-6 ring-1 ring-hairline sm:grid-cols-2 md:p-10"
                >
                  {saved.length > 0 && (
                    <div className="sm:col-span-2">
                      <p className={LABEL}>Inspiration attached</p>
                      {saved.map(project => (
                        <div key={project.id} className="flex items-center justify-between border-b border-hairline text-sm">
                          {project.name}
                          <SaveButton project={project} />
                        </div>
                      ))}
                    </div>
                  )}
                  <div>
                    <label htmlFor={sectionId + "-name"} className={LABEL}>
                      NAME
                    </label>
                    <input
                      id={sectionId + "-name"}
                      name="name"
                      required
                      maxLength={120}
                      autoComplete="name"
                      className={FIELD}
                      placeholder="Your full name"
                    />
                  </div>
                  <div>
                    <label htmlFor={sectionId + "-email"} className={LABEL}>
                      EMAIL
                    </label>
                    <input
                      id={sectionId + "-email"}
                      name="email"
                      type="email"
                      required
                      maxLength={254}
                      autoComplete="email"
                      className={FIELD}
                      placeholder="name@company.com"
                    />
                  </div>
                  <div>
                    <label htmlFor={sectionId + "-type"} className={LABEL}>
                      PROJECT TYPE
                    </label>
                    <div className="relative">
                      <select
                        id={sectionId + "-type"}
                        name="projectType"
                        required
                        defaultValue=""
                        className={`${FIELD} appearance-none pr-8 invalid:text-ink-3`}
                      >
                        <option value="" disabled>
                          Select a type
                        </option>
                        {commission.projectTypes.map(t => (
                          <option key={t} value={t} className="bg-plaster text-ink">
                            {t}
                          </option>
                        ))}
                      </select>
                      <ChevronDown
                        size={16}
                        aria-hidden
                        className="pointer-events-none absolute right-4 top-1/2 -translate-y-1/4 text-ink-2"
                      />
                    </div>
                  </div>
                  <div>
                    <label htmlFor={sectionId + "-area"} className={LABEL}>
                      ESTIMATED AREA (SQM)
                    </label>
                    <input
                      id={sectionId + "-area"}
                      name="area"
                      type="number"
                      inputMode="numeric"
                      min={10}
                      max={1000000}
                      className={FIELD}
                      placeholder="e.g. 250"
                    />
                  </div>
                  <div className="sm:col-span-2">
                    <label htmlFor={sectionId + "-note"} className={LABEL}>
                      BRIEF NOTE
                    </label>
                    <textarea
                      id={sectionId + "-note"}
                      name="note"
                      rows={3}
                      maxLength={2000}
                      className={`${FIELD} resize-none`}
                      placeholder="Location, timeline, ambitions."
                    />
                  </div>
                  <div className="flex flex-wrap items-center gap-6 sm:col-span-2">
                    <button
                      type="submit"
                      disabled={status === "sending"}
                      className="mono-label rounded-full bg-deep px-9 py-4 text-obsidian transition-transform duration-300 hover:scale-[1.03] disabled:opacity-60"
                    >
                      {status === "sending" ? "SENDING…" : brand.inquiryEndpoint ? "SUBMIT INQUIRY" : "PREVIEW INQUIRY"}
                    </button>
                    {!brand.inquiryEndpoint && (
                      <p role="status" className="text-sm text-ink-2 [overflow-wrap:anywhere]">
                        Demo form. Nothing is sent or stored; your preview stays in this browser.
                        {preview && (
                          <>
                            <span className="mt-4 block whitespace-pre-line">{brief}</span>
                            <a
                              className="mt-4 inline-flex items-center gap-1.5 text-ink underline underline-offset-4"
                              href={`data:text/plain;charset=utf-8,${encodeURIComponent(brief)}`}
                              download="Atrium-brief.txt"
                            >
                              Download brief <Download size={14} aria-hidden />
                            </a>
                          </>
                        )}
                      </p>
                    )}
                    {status === "error" && (
                      <p role="alert" className="text-sm text-ink-2">
                        Something went wrong. Please email {brand.email}.
                      </p>
                    )}
                    <p className="w-full text-xs leading-relaxed text-ink-3">
                      By submitting, you agree that Atrium may use these details to respond to your enquiry, as described in our{" "}
                      <Link href="/privacy" className="text-ink underline underline-offset-4">
                        Privacy Policy
                      </Link>{" "}
                      (PDPA) and{" "}
                      <Link href="/terms" className="text-ink underline underline-offset-4">
                        Terms of Service
                      </Link>
                      .
                    </p>
                  </div>
                </motion.form>
              )}
            </AnimatePresence>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
