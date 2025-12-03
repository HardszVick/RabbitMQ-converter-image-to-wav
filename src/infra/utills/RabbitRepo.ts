import amqp from "amqplib";
import RepoBase from "../../domain/interfaces/RepoBase";
import { Audio } from "../../domain/entities/Audio";

export class RabbitMQRepository implements RepoBase {
  private connection: amqp.ChannelModel | null = null;
  private channel: amqp.Channel | null = null;

  constructor(private readonly uri: string, private queue: string) {}

  connect = async (): Promise<void> => {
    this.connection = await amqp.connect(this.uri);
    this.channel = await this.connection.createChannel();
  };

  getAll = async (): Promise<Audio[]> => {
    if (!this.channel) throw new Error("Channel não inicializado");

    await this.channel.assertQueue(this.queue);

    const messages: Audio[] = [];

    while (true) {
      const msg = await this.channel.get(this.queue, { noAck: false });
      if (!msg) break;

      const data = JSON.parse(msg.content.toString());
      messages.push(data);

      this.channel.ack(msg);
    }

    return messages;
  };

  disconect = async (): Promise<void> => {
    if (this.channel && this.connection) {
      await this.channel.close();
      await this.connection.close();
    }
  };
}
