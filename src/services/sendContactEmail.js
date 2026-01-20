import { emailTransporter } from "./email.js";

export const sendContactEmail = async ({ name, email, message }) =>
  await emailTransporter.sendMail({
    from: `"${process.env.USER_NAME}" <${process.env.USER_EMAIL}>`,
    to: email,
    replyTo: email,
    subject: `New Contact Message from ${name}`,
    html: `
      <h2>New Contact Message</h2>
      <p><strong>Name:</strong> ${name}</p>
      <p><strong>Email:</strong> ${email}</p>
      <p>${message.replace(/\n/g, "<br/>")}</p>
    `,
  });
