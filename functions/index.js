// Sends the invitation email through Resend when an admin invites someone in the app (members/{key} is created).
const { onValueCreated } = require("firebase-functions/v2/database");
const { defineSecret, defineString } = require("firebase-functions/params");
const logger = require("firebase-functions/logger");

const RESEND_API_KEY = defineSecret("RESEND_API_KEY");
// The sender must be on a domain that is verified in Resend.
const MAIL_FROM = defineString("MAIL_FROM", { default: "Pokerur <pokerur@kjaer-jensen.dk>" });
const APP_URL = defineString("APP_URL", { default: "https://pokerur.kjaer-jensen.dk/" });

const esc = (s) => String(s).replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));

exports.sendInvite = onValueCreated(
  { ref: "/members/{key}", region: "europe-west1", secrets: [RESEND_API_KEY] },
  async (event) => {
    const m = event.data.val() || {};
    // The first admin claims access themselves (no "by"): nothing to send.
    if (!m.email || !m.by) return;
    const url = APP_URL.value(), to = m.email, by = m.by;
    const text =
      `Hej!\n\n${by} har inviteret dig til pokeruret.\n\n` +
      `1. Åbn ${url}\n2. Tryk "Log ind med Google", og vælg kontoen ${to}\n\n` +
      `På iPhone kan du lægge uret på hjemmeskærmen: tryk Del, og vælg "Føj til hjemmeskærm".\n\n` +
      `---\n\n${by} has invited you to the poker clock. Open ${url} and sign in with Google as ${to}.\n`;
    const html =
      `<p>Hej!</p><p>${esc(by)} har inviteret dig til pokeruret.</p>` +
      `<ol><li>Åbn <a href="${esc(url)}">${esc(url)}</a></li><li>Tryk <b>Log ind med Google</b>, og vælg kontoen <b>${esc(to)}</b></li></ol>` +
      `<p>På iPhone kan du lægge uret på hjemmeskærmen: tryk Del, og vælg <i>Føj til hjemmeskærm</i>.</p><hr>` +
      `<p style="color:#666">${esc(by)} has invited you to the poker clock. Open <a href="${esc(url)}">${esc(url)}</a> and sign in with Google as ${esc(to)}.</p>`;
    let res, body;
    try {
      res = await fetch("https://api.resend.com/emails", {
      method: "POST",
      headers: { Authorization: `Bearer ${RESEND_API_KEY.value()}`, "Content-Type": "application/json" },
      body: JSON.stringify({ from: MAIL_FROM.value(), to: [to], reply_to: by, subject: "Invitation til pokeruret", text, html }),
      });
      body = await res.text();
    } catch (e) {
      logger.error("Could not reach Resend", e);
      await event.data.ref.child("mailError").set(String(e.message || e).slice(0, 200));
      return;
    }
    if (!res.ok) {
      logger.error("Resend refused the invite", { status: res.status, body });
      await event.data.ref.child("mailError").set(`${res.status}: ${body.slice(0, 200)}`);
      return;
    }
    await event.data.ref.child("mailed").set(Date.now());
    logger.info("Invite sent", { to });
  }
);
