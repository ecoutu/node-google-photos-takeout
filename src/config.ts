import "dotenv/config";

export interface Config {
  rootPath: string;
}

export const getConfig = (): Config => {
  return {
    rootPath: process.env.ROOT_PATH || "../data",
  };
};
