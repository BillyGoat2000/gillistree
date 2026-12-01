"use client";

import { useRef, useState } from "react";
import { business, services } from "./content";

export default function EstimateForm({
  commercial = false,
}: {
  commercial?: boolean;
}) {
  const [step, setStep] = useState(1);
  const [property, setProperty] = useState(
    commercial ? "Commercial" : "Residential",
  );
  const [status, setStatus] = useState("");
  const heading = useRef<HTMLHeadingElement>(null);
  const [projectValues, setProjectValues] = useState<Record<string, string>>(
    {},
  );

  function changeStep(next: number) {
    setStep(next);
    setStatus("");
    requestAnimationFrame(() => heading.current?.focus());
  }

  return (
    <form
      className="estimate-form"
      onSubmit={(event) => {
        event.preventDefault();
        const form = new FormData(event.currentTarget);
        if (step === 1) {
          setProjectValues(
            Object.fromEntries(
              Array.from(form.entries()).map(([key, value]) => [
                key,
                String(value),
              ]),
            ),
          );
          changeStep(2);
          return;
        }
        const contact = Object.fromEntries(
          Array.from(form.entries()).map(([key, value]) => [
            key,
            String(value),
          ]),
        );
        const values = { ...projectValues, ...contact };
        const body = [
          "Hello Gillis Tree Solutions,",
          "",
          "I’d like a free estimate for:",
          ...Object.entries(values).map(([key, value]) => `${key}: ${value}`),
          "",
          "Please contact me to discuss the project.",
        ].join("\n");
        window.location.href = `mailto:${business.email}?subject=${encodeURIComponent(`Free estimate — ${values.Service || "Tree work"}`)}&body=${encodeURIComponent(body)}`;
        setStatus(
          "Your email app will open with the details filled in. Attach any photos there, then send the email. Nothing has been sent by this website. If no app opens, call or text 616-438-3984.",
        );
      }}
    >
      <div className="form-progress">
        <span className={step === 1 ? "current" : "complete"}>
          01 <b>Your project</b>
        </span>
        <span className={step === 2 ? "current" : ""}>
          02 <b>Your details</b>
        </span>
      </div>
      <h3 ref={heading} tabIndex={-1}>
        {step === 1 ? "What can we help with?" : "How can we reach you?"}
      </h3>
      <fieldset hidden={step !== 1} disabled={step !== 1}>
        <legend className="sr-only">Your project</legend>
        <div className="property-options">
          {["Residential", "Commercial"].map((type) => (
            <label className={property === type ? "chosen" : ""} key={type}>
              <input
                type="radio"
                name="Property type"
                value={type}
                checked={property === type}
                onChange={() => setProperty(type)}
              />
              {type}
            </label>
          ))}
        </div>
        <label>
          Service needed
          <select name="Service" required defaultValue="">
            <option value="" disabled>
              Select a service
            </option>
            {services.map((service) => (
              <option key={service.name}>{service.name}</option>
            ))}
            <option>Help me decide</option>
          </select>
        </label>
        <label>
          Property address
          <input
            name="Property address"
            autoComplete="street-address"
            placeholder="Street, city and ZIP"
            required
            maxLength={180}
          />
        </label>
        {property === "Commercial" && (
          <label>
            Company / organization
            <input name="Company" autoComplete="organization" maxLength={120} />
          </label>
        )}
        <label>
          Tell us about the work
          <textarea
            name="Project description"
            placeholder="Which trees or areas need attention?"
            required
            rows={3}
            maxLength={1000}
          />
        </label>
        <button className="button" type="submit">
          Continue <span aria-hidden="true">→</span>
        </button>
      </fieldset>
      <fieldset hidden={step !== 2} disabled={step !== 2}>
        <legend className="sr-only">Your contact details</legend>
        <div className="form-grid">
          <label>
            First name
            <input
              name="First name"
              autoComplete="given-name"
              required
              maxLength={60}
            />
          </label>
          <label>
            Last name
            <input
              name="Last name"
              autoComplete="family-name"
              required
              maxLength={60}
            />
          </label>
        </div>
        <label>
          Email address
          <input
            name="Email"
            type="email"
            autoComplete="email"
            required
            maxLength={160}
          />
        </label>
        <label>
          Phone number
          <input
            name="Phone"
            type="tel"
            autoComplete="tel"
            required
            maxLength={30}
          />
        </label>
        <div className="form-grid">
          <label>
            Best way to reach you
            <select name="Contact preference">
              <option>Phone</option>
              <option>Text</option>
              <option>Email</option>
            </select>
          </label>
          <label>
            Timing
            <select name="Timing">
              <option>Flexible</option>
              <option>As soon as available</option>
              <option>Planning ahead</option>
            </select>
          </label>
        </div>
        <p className="form-explanation">
          This opens a draft in your email app. You can add project photos
          before sending.
        </p>
        <button className="button" type="submit">
          Open email request <span aria-hidden="true">↗</span>
        </button>
        <button className="back" type="button" onClick={() => changeStep(1)}>
          ← Back to your project
        </button>
      </fieldset>
      <p className="form-status" role="status">
        {status}
      </p>
      <p className="form-footnote">
        Send your request through your email app. Prefer to talk?{" "}
        <a href={`tel:${business.tel}`}>{business.phone}</a>
      </p>
    </form>
  );
}
