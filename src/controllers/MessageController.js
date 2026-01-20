import { MessageModel } from "../models/MessageModel.js";
import { sendContactEmail } from "../services/sendContactEmail.js";

export const getMessages = async (_, res) => {
  try {
    const messages = await MessageModel.getAll();
    res.json({ responseDetails: messages });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

export const createMessage = async (req, res) => {
  try {
    const mail = await MessageModel.create(req.body);
    const data = await sendContactEmail({
      name: mail.name,
      email: mail.email,
      message: mail.message,
    });
    res
      .status(201)
      .json({ responseDetails: { message: "Email Sent Successfully" } });
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
};
