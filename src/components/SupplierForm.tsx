"use client";

import { useState } from "react";
import { regions } from "@/content/locations";

const categories = ["Raw Material", "Equipment", "Services", "Labour", "Others"];

/**
 * Supplier registration form.
 *
 * NOTE: No submission backend is wired yet (see AUDIT_REPORT.md open question
 * on what powers the current forms). Until a backend/ATS/email endpoint is
 * confirmed, this composes a mailto to the sales team as a safe fallback so no
 * submissions are silently lost.
 */
export function SupplierForm() {
  const [submitted, setSubmitted] = useState(false);

  function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = e.currentTarget;
    const data = new FormData(form);
    const body = [
      `Company: ${data.get("company")}`,
      `Location: ${data.get("location")}`,
      `Category: ${data.get("category")}`,
      `Item of supply: ${data.get("item")}`,
      `Contact person: ${data.get("contact")}`,
      `Email: ${data.get("email")}`,
      `Phone: ${data.get("phone")}`,
    ].join("\n");
    window.location.href = `mailto:sales@rdc.in?subject=${encodeURIComponent(
      "Supplier registration",
    )}&body=${encodeURIComponent(body)}`;
    setSubmitted(true);
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-5">
      <div className="grid gap-5 sm:grid-cols-2">
        <Field label="Company name" name="company" required />
        <SelectField label="Supply location" name="location" required>
          <option value="All India">All India</option>
          {regions.map((r) => (
            <option key={r.name} value={r.name}>
              {r.name}
            </option>
          ))}
        </SelectField>
        <SelectField label="Category of supply" name="category" required>
          {categories.map((c) => (
            <option key={c} value={c}>
              {c}
            </option>
          ))}
        </SelectField>
        <Field label="Item of supply" name="item" placeholder="e.g. Cement, aggregates, admixtures" />
        <Field label="Contact person" name="contact" required />
        <Field label="Email" name="email" type="email" required />
        <Field label="Phone" name="phone" type="tel" required />
      </div>

      <button
        type="submit"
        className="inline-flex h-12 items-center justify-center rounded-full bg-accent px-6 text-sm font-semibold text-accent-contrast transition-transform hover:-translate-y-0.5"
      >
        Submit registration
      </button>

      {submitted && (
        <p role="status" className="text-sm text-foreground/60">
          Opening your email client to send the registration to our purchase
          team. If it doesn&rsquo;t open, email{" "}
          <a href="mailto:sales@rdc.in" className="text-accent hover:underline">
            sales@rdc.in
          </a>{" "}
          directly.
        </p>
      )}
    </form>
  );
}

function Field({
  label,
  name,
  type = "text",
  required,
  placeholder,
}: {
  label: string;
  name: string;
  type?: string;
  required?: boolean;
  placeholder?: string;
}) {
  return (
    <label className="block">
      <span className="mb-1.5 block text-sm font-medium text-foreground/70">
        {label} {required && <span className="text-accent">*</span>}
      </span>
      <input
        type={type}
        name={name}
        required={required}
        placeholder={placeholder}
        className="w-full rounded-lg border border-border bg-background px-3 py-2.5 text-sm outline-none transition-colors focus:border-accent"
      />
    </label>
  );
}

function SelectField({
  label,
  name,
  required,
  children,
}: {
  label: string;
  name: string;
  required?: boolean;
  children: React.ReactNode;
}) {
  return (
    <label className="block">
      <span className="mb-1.5 block text-sm font-medium text-foreground/70">
        {label} {required && <span className="text-accent">*</span>}
      </span>
      <select
        name={name}
        required={required}
        className="w-full rounded-lg border border-border bg-background px-3 py-2.5 text-sm outline-none transition-colors focus:border-accent"
      >
        {children}
      </select>
    </label>
  );
}
