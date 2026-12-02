const esc = (value = "") =>
  String(value)
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");

const TYPE_LABELS = {
  institution: "Financial Institution",
  corporate: "Business / Corporate",
};

const FONT = "-apple-system,BlinkMacSystemFont,'Segoe UI',Helvetica,Arial,sans-serif";

const row = (label, value) => `
  <tr>
    <td style="padding:14px 0;border-bottom:1px solid #eeeeee;">
      <div style="font:600 11px/1 ${FONT};letter-spacing:0.08em;text-transform:uppercase;color:#8a8a8a;">${label}</div>
      <div style="margin-top:6px;font:400 15px/1.5 ${FONT};color:#0a0a0a;">${value}</div>
    </td>
  </tr>`;

export function buildContactEmail(data) {
  const { source, customerType, division, name, company, email, message } = data;

  const type = TYPE_LABELS[customerType] || "-";
  const safeMessage = message ? esc(message).replace(/\n/g, "<br/>") : "No additional requirements provided.";
  const received = new Date().toLocaleString("en-GB", {
    dateStyle: "medium",
    timeStyle: "short",
    timeZone: "UTC",
  }) + " UTC";

  const html = `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="utf-8" />
  <meta name="viewport" content="width=device-width,initial-scale=1" />
  <title>New enquiry</title>
</head>
<body style="margin:0;padding:0;background:#f4f4f5;">
  <div style="display:none;max-height:0;overflow:hidden;opacity:0;">
    New enquiry from ${esc(name)} at ${esc(company)}
  </div>

  <table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="background:#f4f4f5;padding:32px 16px;">
    <tr>
      <td align="center">
        <table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="max-width:560px;background:#ffffff;border:1px solid #e5e5e5;border-radius:16px;overflow:hidden;">

          <!-- top accent -->
          <tr><td style="height:4px;background:#0a0a0a;font-size:0;line-height:0;">&nbsp;</td></tr>

          <!-- header -->
          <tr>
            <td style="padding:32px 36px 8px;">
              <div style="font:600 11px/1 ${FONT};letter-spacing:0.1em;text-transform:uppercase;color:#8a8a8a;">${esc(source)}</div>
              <h1 style="margin:10px 0 0;font:700 24px/1.25 ${FONT};color:#0a0a0a;">New enquiry received</h1>
              <p style="margin:8px 0 0;font:400 14px/1.5 ${FONT};color:#6b6b6b;">${esc(received)}</p>
            </td>
          </tr>

          <!-- details -->
          <tr>
            <td style="padding:16px 36px 0;">
              <table role="presentation" width="100%" cellpadding="0" cellspacing="0">
                ${row("Name", esc(name))}
                ${row("Company", esc(company))}
                ${row("Email", `<a href="mailto:${esc(email)}" style="color:#0a0a0a;text-decoration:underline;">${esc(email)}</a>`)}
                ${row("Client type", esc(type))}
                ${row("Division", esc(division || "-"))}
              </table>
            </td>
          </tr>

          <!-- message -->
          <tr>
            <td style="padding:24px 36px 0;">
              <div style="font:600 11px/1 ${FONT};letter-spacing:0.08em;text-transform:uppercase;color:#8a8a8a;">Requirements</div>
              <div style="margin-top:10px;padding:16px 18px;background:#fafafa;border:1px solid #eeeeee;border-radius:10px;font:400 15px/1.6 ${FONT};color:#0a0a0a;">
                ${safeMessage}
              </div>
            </td>
          </tr>

          <!-- button -->
          <tr>
            <td style="padding:28px 36px 36px;">
              <a href="mailto:${esc(email)}?subject=${encodeURIComponent("Re: Your enquiry to " + source)}"
                 style="display:inline-block;padding:13px 28px;background:#0a0a0a;color:#ffffff;font:600 14px/1 ${FONT};text-decoration:none;border-radius:999px;">
                Reply to ${esc(name.split(" ")[0])}
              </a>
            </td>
          </tr>
        </table>

        <p style="max-width:560px;margin:20px 0 0;font:400 12px/1.5 ${FONT};color:#9a9a9a;text-align:center;">
          Sent automatically from the ${esc(source)} website contact form.
        </p>
      </td>
    </tr>
  </table>
</body>
</html>`;

  const text = [
    `New enquiry - ${source}`,
    `Received: ${received}`,
    "",
    `Name: ${name}`,
    `Company: ${company}`,
    `Email: ${email}`,
    `Client type: ${type}`,
    `Division: ${division || "-"}`,
    "",
    "Requirements:",
    message || "No additional requirements provided.",
  ].join("\n");

  return { html, text };
}