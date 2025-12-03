import { Audio } from "../entities/Audio";

export default interface RepoBase {
  connect(): Promise<void>;
  disconect(): Promise<void>;
  getAll(): Promise<Audio[]>;
}
