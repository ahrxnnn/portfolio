"use client";

import { useState } from "react";
import FormField from "@/components/FormField";

const emptyForm = { name: "", email: "", message: "" };
const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

function validate(values) {
  const errors = {};
  if (!values.name.trim()) errors.name = "Please enter your name.";
  if (!values.email.trim()) errors.email = "Please enter your email.";
  else if (!emailPattern.test(values.email)) errors.email = "Please enter a valid email address.";
  if (!values.message.trim()) errors.message = "Please enter a message.";
  return errors;
}

export default function ContactForm({ recipient }) {
  const [values, setValues] = useState(emptyForm);
  const [errors, setErrors] = useState({});
  const [status, setStatus] = useState(null); // "success" | "error" | null

  function handleChange(event) {
    const { name, value } = event.target;
    setValues((current) => ({ ...current, [name]: value }));
    // Clear a field's error as soon as the user edits it.
    setErrors((current) => ({ ...current, [name]: undefined }));
  }

  function handleSubmit(event) {
    event.preventDefault();
    const newErrors = validate(values);
    setErrors(newErrors);

    if (Object.keys(newErrors).length > 0) {
      setStatus("error");
      return;
    }

    // No backend: open the visitor's email app with the message pre-filled.
    const subject = encodeURIComponent(`Portfolio message from ${values.name}`);
    const body = encodeURIComponent(`${values.message}\n\nFrom: ${values.name} (${values.email})`);
    window.location.href = `mailto:${recipient}?subject=${subject}&body=${body}`;

    setStatus("success");
    setValues(emptyForm);
  }

  return (
    <form onSubmit={handleSubmit} noValidate className="space-y-3">
      <FormField id="name" label="Name" value={values.name} onChange={handleChange} error={errors.name} />
      <FormField id="email" label="Email" type="email" value={values.email} onChange={handleChange} error={errors.email} />
      <FormField id="message" label="Message" value={values.message} onChange={handleChange} error={errors.message} multiline />

      <div className="flex justify-end pt-2">
        <button
          type="submit"
          className="border-b-4 border-purple-600 px-1 pb-1 text-sm font-bold uppercase tracking-[0.2em] text-zinc-900 transition hover:text-purple-500 dark:text-white dark:hover:text-purple-400"
        >
          Submit
        </button>
      </div>

      {status === "success" && (
        <p role="status" className="border-l-4 border-green-500 bg-green-500/10 p-4 text-sm text-green-700 dark:text-green-400">
          Thanks! Your email app should open with your message ready to send.
        </p>
      )}
      {status === "error" && (
        <p role="alert" className="border-l-4 border-red-500 bg-red-500/10 p-4 text-sm text-red-600 dark:text-red-400">
          Please fix the highlighted fields and try again.
        </p>
      )}
    </form>
  );
}
