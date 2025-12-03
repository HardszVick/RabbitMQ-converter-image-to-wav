import RepoBase from "../../domain/interfaces/RepoBase";
import { AudioService } from "../services/AudioService";
import pLimit from "p-limit";

export class ConvertAudioToWAVUseCase {
  constructor(
    private readonly repo: RepoBase,
    private readonly audioService: AudioService
  ) {}

  async execute(): Promise<void> {
    await this.repo.connect();

    const messages = await this.repo.getAll();

    const limit = pLimit(2);

    await Promise.all(
      messages.map((msg) =>
        limit(() =>
          this.audioService.convertAudioToWAV(
            `${msg.filePath}${msg.fileName}.${msg.fileExtension}`,
            `${msg.filePath}${msg.fileName}.wav`
          )
        )
      )
    );

    await this.repo.disconect();
  }
}
