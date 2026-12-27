"use client";

import { useActionState, useEffect, useRef, type ReactNode } from "react";
import { ArrowRight, Check } from "lucide-react";
import { requestAccess, type JoinState } from "./actions";

const LABEL = "text-sm font-medium text-shrwd-text";
const HINT = "text-xs text-shrwd-subtext leading-relaxed";
const CARD = "bg-shrwd-card border border-shrwd-border rounded-2xl p-6 sm:p-8";
const INPUT =
    "w-full bg-shrwd-bg border border-shrwd-border-hover focus:border-[#50C878] aria-invalid:border-red-500 text-shrwd-text px-4 py-3 rounded-xl outline-none transition-colors placeholder:text-shrwd-subtext text-base";

function FieldError({ id, message }: { id: string; message?: string }) {
    return message ? <p id={id} className="text-sm text-red-400">{message}</p> : null;
}

/* `intro` and `details` stand above and below the form, and go once it is sent */
export default function JoinForm({ intro, details }: { intro: ReactNode; details: ReactNode }) {
    const [state, submit, sending] = useActionState<JoinState, FormData>(requestAccess, { sent: false });
    const form = useRef<HTMLFormElement>(null);
    const thanks = useRef<HTMLHeadingElement>(null);
    const { values, errors } = state;

    /* take keyboard and screen reader users to what changed */
    useEffect(() => {
        if (state.sent) thanks.current?.focus();
        else form.current?.querySelector<HTMLElement>('[aria-invalid="true"], [data-invalid="true"], [role="alert"]')?.focus();
    }, [state]);

    if (state.sent) {
        return (
            <div className={`${CARD} flex flex-col items-center text-center`}>
                <div className="w-14 h-14 rounded-full bg-[#50C878]/15 flex items-center justify-center mb-6">
                    <Check className="w-7 h-7 text-[#50C878]" aria-hidden />
                </div>
                <h2 ref={thanks} tabIndex={-1} className="text-xl font-semibold text-white mb-3 outline-none">
                    Thanks{values?.name ? `, ${values.name}` : ""}. Your request is in.
                </h2>
                <p className="text-shrwd-subtext text-sm leading-relaxed break-words max-w-full">
                    If a place opens, you&apos;ll get an email at{" "}
                    <span className="text-shrwd-text">{values?.email}</span>.
                </p>
            </div>
        );
    }

    return (
        <>
            {intro}
            <div className={CARD}>
                <form ref={form} action={submit} noValidate className="group flex flex-col gap-6 scheme-dark">
                    <div className="flex flex-col gap-2">
                        <label htmlFor="name" className={LABEL}>First name</label>
                        <input id="name" name="name" autoComplete="given-name" maxLength={60} defaultValue={values?.name}
                               aria-invalid={!!errors?.name} aria-describedby="name-error" className={INPUT} />
                        <FieldError id="name-error" message={errors?.name} />
                    </div>

                    <div className="flex flex-col gap-2">
                        <label htmlFor="email" className={LABEL}>Google account email</label>
                        <input id="email" name="email" type="email" autoComplete="email" maxLength={254}
                               defaultValue={values?.email} aria-invalid={!!errors?.email}
                               aria-describedby="email-hint email-error" className={INPUT} />
                        <p id="email-hint" className={HINT}>The one you use for the Play Store.</p>
                        <FieldError id="email-error" message={errors?.email} />
                    </div>

                    <fieldset className="flex flex-col gap-2" aria-describedby="phone-error">
                        <legend className={`${LABEL} mb-2`}>Your phone</legend>
                        <div className="grid grid-cols-2 gap-3">
                            {([["android", "Android"], ["iphone", "iPhone"]] as const).map(([value, label]) => (
                                <label key={value}
                                       className="flex items-center gap-3 border border-shrwd-border-hover rounded-xl px-4 py-3 cursor-pointer transition-colors has-checked:border-[#50C878] has-focus-visible:outline-2 has-focus-visible:outline-white">
                                    <input type="radio" name="phone" value={value} id={`phone-${value}`}
                                           defaultChecked={values?.phone === value} data-invalid={!!errors?.phone}
                                           className="accent-[#50C878] w-4 h-4" />
                                    <span className="text-sm">{label}</span>
                                </label>
                            ))}
                        </div>
                        <p className={`${HINT} hidden group-has-[#phone-iphone:checked]:block`}>
                            Not on iPhone yet, but you can still ask.
                        </p>
                        <FieldError id="phone-error" message={errors?.phone} />
                    </fieldset>

                    <div className="flex flex-col gap-2">
                        <label htmlFor="reason" className={LABEL}>
                            What would you use it for? <span className="text-shrwd-subtext font-normal">(optional)</span>
                        </label>
                        <textarea id="reason" name="reason" rows={3} maxLength={500} defaultValue={values?.reason}
                                  aria-invalid={!!errors?.reason} aria-describedby="reason-error"
                                  className={`${INPUT} resize-y`} />
                        <FieldError id="reason-error" message={errors?.reason} />
                    </div>

                    {/* hidden from people, to catch bots */}
                    <div className="hidden" aria-hidden>
                        <input name="website" tabIndex={-1} autoComplete="off" aria-label="Leave this empty" />
                    </div>

                    {state.problem && (
                        <p role="alert" tabIndex={-1} className="text-sm text-red-400 leading-relaxed outline-none break-words">
                            {state.problem}
                        </p>
                    )}

                    <button type="submit" disabled={sending}
                            className="w-full bg-shrwd-text hover:bg-gray-200 text-black font-semibold py-3.5 px-4 rounded-xl transition-colors flex items-center justify-center gap-2 disabled:opacity-60 text-sm">
                        {sending ? "Sending..." : "Request access"}
                        {!sending && <ArrowRight className="w-4 h-4" aria-hidden />}
                    </button>
                </form>
            </div>
            {details}
        </>
    );
}
