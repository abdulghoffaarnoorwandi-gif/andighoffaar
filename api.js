"use strict";
async function callApi(payload) {
  const url = typeof CONFIG !== "undefined" ? String(CONFIG.API_URL || "").trim() : "";
  if (!/^https:\/\/script\.google\.com\/macros\/s\/[^/]+\/exec(?:\?.*)?$/.test(url)) {
    throw new Error("URL Apps Script belum diisi dengan benar di config.js.");
  }
  // text/plain is a simple POST; JSON response is checked before displaying success.
  const response = await fetch(url, {
    method: "POST",
    headers: {"Content-Type": "text/plain;charset=UTF-8"},
    body: JSON.stringify(payload),
    redirect: "follow",
    credentials: "omit"
  });
  if (!response.ok) throw new Error("Server merespons dengan status " + response.status + ".");
  const data = await response.json();
  if (!data || data.success !== true) throw new Error(data?.message || "Server belum mengonfirmasi keberhasilan.");
  return data;
}
