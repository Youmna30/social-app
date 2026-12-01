import { createTransport, Transporter } from "nodemailer";
import { INotificationProvider } from "./notification.interface";

interface INodemailerConfig {
  user: string;
  password: string;
  fromEmail: string;
  host: string;
  port: number;
}
export class NodemailerProvider implements INotificationProvider {
  private client: Transporter;
  private fromEmail: string;

  constructor(config: INodemailerConfig) {
    this.client = createTransport({
      host: config.host,
      port: config.port,
      secure: false,
      auth: {
        user: config.user,
        pass: config.password,
      },
    });
    this.fromEmail = config.fromEmail;
  }
  async send(to: string, title: string, body: string) {
    await this.client.sendMail({
      from: `${this.fromEmail}`,
      to: to,
      subject: title,
      html: body,
    });
  }
}
