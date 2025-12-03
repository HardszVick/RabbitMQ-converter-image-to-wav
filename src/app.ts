import { AudioService } from "./application/services/AudioService";
import { ConvertAudioToWAVUseCase } from "./application/usecases/sendEmailUseCases";
import AudioProvider from "./infra/utills/AudioProvider";
import { RabbitMQRepository } from "./infra/utills/RabbitRepo";
import { wait } from "./infra/utills/wait";

const main = async (runOnce?: boolean) => {
  const uriRabbit = "myUriRabbit";
  const queueRabbit = "myQueue";

  const repo = new RabbitMQRepository(uriRabbit, queueRabbit);

  const audioProvider = new AudioProvider();
  const audioService = new AudioService(audioProvider);
  const useCase = new ConvertAudioToWAVUseCase(repo, audioService);

  await useCase.execute();
  if (!runOnce) {
    do {
      await wait(300);
      await useCase.execute();
    } while (!runOnce);
  }
};

main();
