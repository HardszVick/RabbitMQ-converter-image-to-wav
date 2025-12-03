export const wait = (ms: number) =>
  new Promise((resolve) => setTimeout(resolve, ms));

export const waitRandom = (maxSeconds: number) => {
  const sec = Math.floor(Math.random() * maxSeconds) + 1;
  return wait(sec * 1000);
};
