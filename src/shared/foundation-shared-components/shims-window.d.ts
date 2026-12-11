// A module, imported by the files that use it (`import type {} from "../shims-window"`): an application compiles
// our sources with its own tsconfig, which does not include this file.
declare global {
  interface Window {
    initMap?: Promise<void>;
  }
}

export {};
