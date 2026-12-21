/**
 * Opens the visitor's email app with the form filled in, ready to send. Used by forms that have no
 * API to post to. `fields` keeps its order; empty values are left out.
 */
export const emailForm = (to: string, subject: string, fields: Record<string, unknown>) => {
  const body = Object.entries(fields)
    .map(([label, value]) => [label, value instanceof Date ? value.toDateString() : String(value ?? "").trim()])
    .filter(([, value]) => value)
    .map(([label, value]) => `${label}: ${value}`)
    .join("\n\n");
  // Email apps cut off very long links.
  window.location.href = `mailto:${to}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body.slice(0, 6000))}`;
};
