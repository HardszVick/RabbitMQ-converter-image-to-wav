export interface IAudioProvider {
  convertToWAV(input: string, output: string): Promise<unknown>;
}