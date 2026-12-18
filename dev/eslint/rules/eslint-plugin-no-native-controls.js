// Un composant n'utilise pas d'élément interactif natif (`<button>`, `<input>`, `<a>`…) habillé de classes faites à la
// main : la lib a ses contrôles (FSButton, FSLink, FSChip, FSCard, FSCheckbox, FSTextField…), qu'on étend au besoin
// (components.md, « Affichage »). Une exception, rare (le champ fichier caché de FSButtonFile), se justifie dans le
// commentaire qui la permet, après ` -- ` : `<!-- eslint-disable-next-line no-native-controls/no-native-controls -- raison -->`.

const RULE_ID = "no-native-controls/no-native-controls";

const NATIVE_CONTROLS = ["a", "button", "input", "select", "textarea"];

const HTML_NAMESPACE = "http://www.w3.org/1999/xhtml";

// Un commentaire qui désactive des règles, et la raison qui suit ` -- ` (la syntaxe d'ESLint, que Vue reprend).
const DIRECTIVE = /^\s*eslint-(disable-next-line|disable-line|disable)\s+([^]*)$/u;

const parseDirective = (text) => {
  const [rules, ...reason] = text.split(/\s-{2,}\s/u);
  const match = DIRECTIVE.exec(rules);
  if (match == null) {
    return null;
  }
  return {
    isBlock: match[1] === "disable",
    rules: match[2].split(/[\s,]+/u).filter(rule => rule.length > 0),
    reason: reason.join(" -- ").trim()
  };
};

export default {
  rules: {
    "no-native-controls": {
      meta: {
        type: "suggestion",
        docs: {
          description: "Pas d'élément interactif natif dans le template d'un composant : un composant FS* de la lib."
        },
        messages: {
          nativeControl: "<{{name}}> natif : utiliser le composant FS* de la lib (FSButton, FSLink, FSChip, FSCard, FSCheckbox, FSTextField…), en l'étendant au besoin (components.md, « Affichage »).",
          missingReason: "Une exception à " + RULE_ID + " se justifie : sa raison suit « -- » dans le commentaire (ligne {{line}})."
        },
        schema: []
      },
      create(context) {
        const sourceCode = context.sourceCode;
        // Hors d'un `.vue` (ou sans template), rien à vérifier.
        if (sourceCode.parserServices?.defineTemplateBodyVisitor == null) {
          return {};
        }
        return sourceCode.parserServices.defineTemplateBodyVisitor({
          // `rawName` garde la casse écrite : `<Button>` est un composant, `<button>` l'élément natif. Un `<a>` de SVG
          // n'est pas un lien HTML.
          VElement(node) {
            if (node.namespace === HTML_NAMESPACE && NATIVE_CONTROLS.includes(node.rawName)) {
              context.report({
                node: node.startTag,
                messageId: "nativeControl",
                data: { name: node.rawName }
              });
            }
          }
        }, {
          Program() {
            const templateBody = sourceCode.ast.templateBody;
            for (const comment of templateBody?.comments ?? []) {
              const directive = parseDirective(comment.value);
              if (directive == null || !directive.rules.includes(RULE_ID) || directive.reason.length > 0) {
                continue;
              }
              // Un `eslint-disable` de bloc couvrirait un signalement posé sur lui : il est signalé au début du template.
              context.report({
                loc: directive.isBlock ? templateBody.loc.start : comment.loc,
                messageId: "missingReason",
                data: { line: comment.loc.start.line.toString() }
              });
            }
          }
        });
      }
    }
  }
};
