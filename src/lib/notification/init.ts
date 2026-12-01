import { FirebaseProvider } from "../../pkg/notification/firebase";
import { MailjetProvider } from "../../pkg/notification/mailjet";
import { env } from "../config/env.js";
import fs from "fs";

export const mailjetProvider = new MailjetProvider({
  apiKey: env.mailjet.apiKey,
  apiSecret: env.mailjet.apiSecret,
  fromEmail: env.mailjet.fromEmail,
  fromName: env.mailjet.fromName,
});

const firebaseConfig = JSON.parse(
  fs.readFileSync(
    "src/lib/config/youmna-social-app-firebase-adminsdk-fbsvc-48780b6e03.json",
    { encoding: "utf-8" },
  ),
);
export const firebaseProvider = new FirebaseProvider(firebaseConfig);
