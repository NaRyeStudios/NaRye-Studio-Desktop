import { initWindows } from "./windows.js";
import { initLauncher } from "./launcher.js";
import { initDock } from "./dock.js";
import { initSettings } from "./settings.js";

export function initDesktop() {
  initWindows();
  initLauncher();
  initDock();
  initSettings();
}
