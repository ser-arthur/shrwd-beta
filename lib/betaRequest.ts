/*
  A request to join the beta: checking what was typed, and writing the email
  that tells the owner. Nothing is stored here. The owner's inbox is the list.
*/

export const KEEP_MONTHS = 6;

const LIMITS = { name: 60, email: 254, reason: 500 };

export type Phone = "android" | "iphone";
export type BetaRequest = { name: string; email: string; phone: Phone; reason: string };
export type Errors = Partial<Record<keyof BetaRequest, string>>;

export type Owner = { name: string; email: string; apiKey: string };

/* Requests stay closed until every setting is there, so nobody can send their
   details to nowhere or see a privacy note without a name on it. */
export function betaOwner(): Owner | null {
    const name = process.env.BETA_OWNER_NAME;
    const email = process.env.BETA_OWNER_EMAIL;
    const apiKey = process.env.RESEND_API_KEY;
    return name && email && apiKey ? { name, email, apiKey } : null;
}

export function readRequest(form: FormData): { values: BetaRequest; errors: Errors } {
    const text = (field: string) => String(form.get(field) ?? "").trim();
    const values: BetaRequest = {
        name: text("name").replace(/\s+/g, " "),
        email: text("email"),
        phone: text("phone") as Phone,
        reason: text("reason"),
    };

    const errors: Errors = {};
    if (!values.name) errors.name = "Enter your first name.";
    else if (values.name.length > LIMITS.name) errors.name = "Use a shorter name.";

    if (values.email.length > LIMITS.email || !/^[^\s@<>,;"]+@[^\s@<>,;"]+\.[^\s@<>,;".]+$/.test(values.email)) {
        errors.email = "Enter an email address, such as ama@gmail.com.";
    }
    if (values.phone !== "android" && values.phone !== "iphone") errors.phone = "Choose your phone.";
    if (values.reason.length > LIMITS.reason) errors.reason = `Keep this under ${LIMITS.reason} characters.`;

    return { values, errors };
}

export function requestEmail(request: BetaRequest, owner: Owner, today: Date) {
    const deleteBy = new Date(today);
    deleteBy.setUTCMonth(deleteBy.getUTCMonth() + KEEP_MONTHS);

    return {
        /* Resend's shared address, which needs no domain but can only write to
           the email of the Resend account itself */
        from: "Shrwd beta <onboarding@resend.dev>",
        to: owner.email,
        reply_to: request.email,
        subject: `Shrwd beta request: ${request.name}`,
        text: [
            `Name: ${request.name}`,
            `Email: ${request.email}`,
            `Phone: ${request.phone === "android" ? "Android" : "iPhone"}`,
            `Why: ${request.reason || "(left empty)"}`,
            "",
            "Reply to this email to answer them.",
            `Delete it by ${deleteBy.toISOString().slice(0, 10)}, or when the beta ends if that is sooner.`,
        ].join("\n"),
    };
}
