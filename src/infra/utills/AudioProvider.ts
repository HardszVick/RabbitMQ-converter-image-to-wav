import ffmpeg from "fluent-ffmpeg";
import ffmpegPath from "ffmpeg-static";
import { IAudioProvider } from "../../domain/interfaces/AudioProvider";

export default class AudioProvider implements IAudioProvider {
  constructor() {
    ffmpeg.setFfmpegPath(ffmpegPath!);
  }

  convertToWAV(input: string, output: string) : Promise<unknown>{
    return new Promise((resolve, reject) => {
      ffmpeg(input)
        .output(output)
        .audioCodec("pcm_s16le") 
        .audioFrequency(16000) 
        .on("end", resolve)
        .on("error", reject)
        .run();
    });
  }
}
