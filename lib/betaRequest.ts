/* checks a beta request and writes the email for it */

export const KEEP_MONTHS = 3;

const LIMITS = { name: 60, email: 254, reason: 500 };

export type BetaRequest = { name: string; email: string; reason: string };
export type Errors = Partial<Record<keyof BetaRequest, string>>;

export type Owner = { email: string; apiKey: string };

/* returns null until requests are set up */
export function betaOwner(): Owner | null {
    const email = process.env.BETA_OWNER_EMAIL;
    const apiKey = process.env.RESEND_API_KEY;
    return email && apiKey ? { email, apiKey } : null;
}

export function readRequest(form: FormData): { values: BetaRequest; errors: Errors } {
    const text = (field: string) => String(form.get(field) ?? "").trim();
    const values: BetaRequest = {
        name: text("name").replace(/\s+/g, " "),
        email: text("email"),
        reason: text("reason"),
    };

    const errors: Errors = {};
    if (!values.name) errors.name = "Enter your first name.";
    else if (values.name.length > LIMITS.name) errors.name = "Use a shorter name.";

    if (values.email.length > LIMITS.email || !/^[^\s@<>,;"]+@[^\s@<>,;"]+\.[^\s@<>,;".]+$/.test(values.email)) {
        errors.email = "Enter an email address, such as ama@gmail.com.";
    }
    if (values.reason.length > LIMITS.reason) errors.reason = `Keep this under ${LIMITS.reason} characters.`;

    return { values, errors };
}

const escapeHtml = (text: string) =>
    text.replace(/[&<>"']/g, (character) => `&#${character.charCodeAt(0)};`);

function emailHtml(rows: [string, string][], footer: string): string {
    const fields = rows.map(([label, value]) => `
      <p style="margin:0 0 4px;font-size:13px;color:#6b7280">${label}</p>
      <p style="margin:0 0 20px;font-size:16px;line-height:1.5;color:#111111;white-space:pre-line;overflow-wrap:anywhere">${escapeHtml(value)}</p>`);

    return `<!doctype html>
<html lang="en">
  <body style="margin:0;padding:24px 12px;background:#f4f4f5;font-family:-apple-system,'Segoe UI',Roboto,Arial,sans-serif">
    <div style="max-width:480px;margin:0 auto;padding:32px;background:#ffffff;border-radius:16px">
      <p style="margin:0 0 24px;font-size:20px;font-weight:600;color:#111111">shrwd<span style="color:#50C878">.</span></p>
      <h1 style="margin:0 0 24px;font-size:22px;color:#111111">New beta request</h1>${fields.join("")}
      <p style="margin:4px 0 0;padding-top:20px;border-top:1px solid #e5e7eb;font-size:13px;line-height:1.5;color:#6b7280">${footer}</p>
    </div>
  </body>
</html>`;
}

export function requestEmail(request: BetaRequest, owner: Owner, today: Date) {
    const deleteBy = new Date(today);
    deleteBy.setUTCMonth(deleteBy.getUTCMonth() + KEEP_MONTHS);
    const date = deleteBy.toLocaleDateString("en-GB", { day: "numeric", month: "long", year: "numeric", timeZone: "UTC" });

    const rows: [string, string][] = [["Name", request.name], ["Email", request.email]];
    if (request.reason) rows.push(["What they'd use it for", request.reason]);
    const footer = `Reply to answer them. Delete by ${date}.`;

    return {
        from: "Shrwd beta <onboarding@resend.dev>",
        to: owner.email,
        reply_to: request.email,
        subject: `Beta request: ${request.name}`,
        text: [...rows.map(([label, value]) => `${label}\n${value}`), footer].join("\n\n"),
        html: emailHtml(rows, footer),
    };
}
