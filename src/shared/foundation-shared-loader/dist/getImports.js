"use strict";
var __createBinding = (this && this.__createBinding) || (Object.create ? (function(o, m, k, k2) {
    if (k2 === undefined) k2 = k;
    var desc = Object.getOwnPropertyDescriptor(m, k);
    if (!desc || ("get" in desc ? !m.__esModule : desc.writable || desc.configurable)) {
      desc = { enumerable: true, get: function() { return m[k]; } };
    }
    Object.defineProperty(o, k2, desc);
}) : (function(o, m, k, k2) {
    if (k2 === undefined) k2 = k;
    o[k2] = m[k];
}));
var __setModuleDefault = (this && this.__setModuleDefault) || (Object.create ? (function(o, v) {
    Object.defineProperty(o, "default", { enumerable: true, value: v });
}) : function(o, v) {
    o["default"] = v;
});
var __importStar = (this && this.__importStar) || (function () {
    var ownKeys = function(o) {
        ownKeys = Object.getOwnPropertyNames || function (o) {
            var ar = [];
            for (var k in o) if (Object.prototype.hasOwnProperty.call(o, k)) ar[ar.length] = k;
            return ar;
        };
        return ownKeys(o);
    };
    return function (mod) {
        if (mod && mod.__esModule) return mod;
        var result = {};
        if (mod != null) for (var k = ownKeys(mod), i = 0; i < k.length; i++) if (k[i] !== "default") __createBinding(result, mod, k[i]);
        __setModuleDefault(result, mod);
        return result;
    };
})();
Object.defineProperty(exports, "__esModule", { value: true });
exports.getImports = getImports;
const parseTemplate_1 = require("./parseTemplate");
const sharedImportMap = __importStar(require("./mapping/foundation-shared-components-imports-map.json"));
const coreImportMap = __importStar(require("./mapping/foundation-core-components-imports-map.json"));
const adminImportMap = __importStar(require("./mapping/foundation-admin-components-imports-map.json"));
const visualizationImportMap = __importStar(require("./mapping/foundation-shared-visualization-imports-map.json"));
function getImports(source, skipShared, skipCore, skipAdmin) {
    const { components, directives } = (0, parseTemplate_1.parseTemplate)(source);
    const resolvedComponents = [];
    const resolvedDirectives = [];
    const imports = new Map();
    if (components.size || directives.size) {
        components.forEach(component => {
            if (!skipShared && component.name in sharedImportMap.components) {
                resolvedComponents.push(component);
                addImport(imports, component.name, component.symbol, sharedImportMap.components[component.name].from);
            }
            else if (!skipShared && component.name in visualizationImportMap.components) {
                resolvedComponents.push(component);
                addImport(imports, component.name, component.symbol, visualizationImportMap.components[component.name].from);
            }
            else if (!skipCore && component.name in coreImportMap.components) {
                resolvedComponents.push(component);
                addImport(imports, component.name, component.symbol, coreImportMap.components[component.name].from);
            }
            else if (!skipAdmin && component.name in adminImportMap.components) {
                resolvedComponents.push(component);
                addImport(imports, component.name, component.symbol, adminImportMap.components[component.name].from);
            }
        });
        // directives.forEach(directive => {
        //   if (importMap.directives.includes(directive.name)) {
        //     resolvedDirectives.push(directive)
        //   }
        // })
    }
    // resolvedComponents.forEach(component => {
    //   addImport(imports, component.name, component.symbol, (sharedImportMap.components as any)[component.name].from)
    // })
    // resolvedDirectives.forEach(directive => {
    //   addImport(imports, directive.name, directive.symbol, 'foundation/lib/directives/index.mjs')
    // })
    return {
        imports,
        components: resolvedComponents,
        directives: resolvedDirectives,
    };
}
function addImport(imports, name, as, from) {
    if (!imports.has(from)) {
        imports.set(from, []);
    }
    imports.get(from).push(`${as}`);
}
