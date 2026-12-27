import assert from "node:assert/strict";
import { test } from "node:test";
import { betaOwner, readRequest, requestEmail } from "../lib/betaRequest.ts";

const good = { name: "Ama", email: "ama@example.com", reason: "Two countries" };
const owner = { email: "owner@example.com", apiKey: "key" };

function read(changes = {}) {
    const form = new FormData();
    for (const [field, value] of Object.entries({ ...good, ...changes })) form.set(field, value);
    return readRequest(form);
}

test("a complete request has no errors, and the reason is optional", () => {
    assert.deepEqual(read(), { values: good, errors: {} });
    assert.deepEqual(read({ reason: "" }).errors, {});
});

test("each bad answer is named", () => {
    assert.deepEqual(Object.keys(readRequest(new FormData()).errors), ["name", "email"]);
    for (const email of ["ama", "ama@", "ama@example", "a b@example.com", "a@example.com,b@example.com", "a@example.com\nBcc: b@example.com"]) {
        assert.deepEqual(Object.keys(read({ email }).errors), ["email"], email);
    }
    assert.deepEqual(Object.keys(read({ name: "a".repeat(61) }).errors), ["name"]);
    assert.deepEqual(Object.keys(read({ reason: "a".repeat(501) }).errors), ["reason"]);
});

test("the email goes to the owner, and a reply goes to the person", () => {
    const email = requestEmail(good, owner, new Date("2026-12-27T12:00:00Z"));
    assert.equal(email.to, owner.email);
    assert.equal(email.reply_to, good.email);
    assert.equal(email.subject, "Beta request: Ama");
    assert.equal(email.text, [
        "Name\nAma",
        "Email\nama@example.com",
        "What they'd use it for\nTwo countries",
        "Reply to answer them. Delete by 27 March 2027.",
    ].join("\n\n"));
    for (const value of ["Ama", "ama@example.com", "Two countries", "27 March 2027"]) assert.ok(email.html.includes(value), value);
});

test("a name cannot add a line to the subject", () => {
    const { values } = read({ name: "Ama\r\nBcc: someone" });
    assert.equal(requestEmail(values, owner, new Date()).subject, "Beta request: Ama Bcc: someone");
});

test("typed html is shown as text, and an empty reason is left out", () => {
    const { values } = read({ name: '<img src="x">', reason: "" });
    const { html } = requestEmail(values, owner, new Date());
    assert.ok(!html.includes("<img"));
    assert.ok(html.includes("&#60;img"));
    assert.ok(!html.includes("use it for"));
});

test("requests stay closed until both settings are there", () => {
    const settings = { BETA_OWNER_EMAIL: "owner@example.com", RESEND_API_KEY: "key" };
    Object.assign(process.env, settings);
    assert.deepEqual(betaOwner(), owner);
    for (const name of Object.keys(settings)) {
        delete process.env[name];
        assert.equal(betaOwner(), null, name);
        process.env[name] = settings[name];
    }
});
