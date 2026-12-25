export function endpoint(id) {
  return /^[a-z0-9_-]+$/i.test(id || "") ? "https://formspree.io/f/" + id : "";
}

export async function sendMessage(id, data) {
  const url = endpoint(id);
  if (!url) throw new Error("The form is not connected yet.");
  for (const key of ["name","email","subject","message"]) {
    const value = String(data.get(key) || "").trim();
    if (!value) throw new Error("Please complete all four fields.");
    data.set(key, value);
  }
  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), 20000);
  let response;
  try {
    response = await fetch(url, {
      method: "POST", headers: { Accept: "application/json" },
      body: data, signal: controller.signal
    });
  } catch {
    throw new Error("Submission could not be confirmed. Check your connection and try again later.");
  } finally {
    clearTimeout(timer);
  }
  if (response.status === 429) throw new Error("Too many attempts. Please try again later.");
  if (!response.ok) throw new Error("The form could not accept your message. Check your details or try again later.");
}
