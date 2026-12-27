"use server";

import { headers } from "next/headers";
import { betaOwner, readRequest, requestEmail, type BetaRequest, type Errors } from "../../lib/betaRequest";
import { clientKey, rateLimit } from "../../lib/rateLimit";

export type JoinState = {
    sent: boolean;
    values?: BetaRequest;
    errors?: Errors;
    problem?: string;
};

export async function requestAccess(_previous: JoinState, form: FormData): Promise<JoinState> {
    const { values, errors } = readRequest(form);

    /* people never see this field, so only a bot fills it in */
    if (form.get("website")) return { sent: true, values };
    if (Object.keys(errors).length > 0) return { sent: false, values, errors };

    if (!rateLimit(clientKey({ headers: await headers() }, "join"), 5, 10 * 60_000)) {
        return { sent: false, values, problem: "That's a lot of requests. Please try again in ten minutes." };
    }

    const owner = betaOwner();
    if (!owner) return { sent: false, values, problem: "Requests aren't open yet. Nothing was sent." };

    try {
        const response = await fetch("https://api.resend.com/emails", {
            method: "POST",
            headers: { Authorization: `Bearer ${owner.apiKey}`, "Content-Type": "application/json" },
            body: JSON.stringify(requestEmail(values, owner, new Date())),
            signal: AbortSignal.timeout(10_000),
        });
        if (response.ok) return { sent: true, values };
        console.error("Beta request not sent: Resend answered", response.status);
    } catch (error) {
        console.error("Beta request not sent:", error instanceof Error ? error.name : "unknown error");
    }
    return {
        sent: false,
        values,
        problem: `Your request didn't go through. Please try again, or email ${owner.email}.`,
    };
}
