import type { Plugin } from "vite";
declare function FoundationSharedAutoImport({ skipShared, skipCore, skipAdmin }?: {
    skipShared?: boolean;
    skipCore?: boolean;
    skipAdmin?: boolean;
}): Plugin[];
export default FoundationSharedAutoImport;
