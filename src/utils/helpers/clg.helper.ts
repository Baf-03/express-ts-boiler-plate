import { appConfig } from "../../config/app_config";

/**
 * Development-only console logger
 */
export function clg(msg = "Default Msg"): void {
  if (appConfig.nodeEnv === "development") {
    console.log(msg);
  }
}

export default clg;
