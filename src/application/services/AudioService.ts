import { IAudioProvider } from "../../domain/interfaces/AudioProvider";

export class AudioService {
  constructor(private readonly provider: IAudioProvider) {}

  async convertAudioToWAV(input: string, output: string): Promise<void> {
    await this.provider.convertToWAV(input, output);
  }
}
