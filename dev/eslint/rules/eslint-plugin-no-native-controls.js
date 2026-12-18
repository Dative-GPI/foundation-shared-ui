// Un composant n'utilise pas d'élément interactif natif (`<button>`, `<input>`, `<a>`…) habillé de classes faites à la
// main : la lib a ses contrôles (FSButton, FSLink, FSChip, FSCard, FSCheckbox, FSTextField…), qu'on étend au besoin
// (components.md, « Affichage »). Une exception, rare (le champ fichier caché de FSButtonFile), se justifie dans le
// commentaire qui la permet, après ` -- ` : `<!-- eslint-disable-next-line no-native-controls/no-native-controls -- raison -->`.

const RULE_ID = "no-native-controls/no-native-controls";

const NATIVE_CONTROLS = ["a", "button", "input", "select", "textarea"];

const HTML_NAMESPACE = "http://www.w3.org/1999/xhtml";

// Un commentaire qui désactive des règles, et la raison qui suit ` -- ` (la syntaxe d'ESLint, que Vue reprend). Sans
// liste de règles, il les désactive toutes, celle-ci comprise.
const DIRECTIVE = /^\s*eslint-(disable-next-line|disable-line|disable)(?:\s+([^]*))?$/u;

const parseDirective = (comment) => {
  const [rules, ...reason] = comment.value.split(/\s-{2,}\s/u);
  const match = DIRECTIVE.exec(rules);
  if (match == null) {
    return null;
  }
  const ruleIds = (match[2] ?? "").split(/[\s,]+/u).filter(rule => rule.length > 0);
  const { start, end } = comment.loc;
  return {
    kind: match[1],
    namesRule: ruleIds.includes(RULE_ID),
    disablesAll: ruleIds.length === 0,
    reason: reason.join(" -- ").trim(),
    // La ligne d'un élément est-elle dans la portée du commentaire ?
    covers: (line) => {
      switch (match[1]) {
        case "disable-next-line": return line === end.line + 1;
        case "disable-line": return line >= start.line && line <= end.line;
        default: return line > end.line;
      }
    }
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

        // Les lignes où commence un élément natif, pour savoir si un commentaire qui désactive tout en couvre un.
        const nativeLines = [];

        // Une exception sans raison. Une directive qui nomme la règle compte toujours ; une qui désactive tout, seulement
        // si elle couvre un élément natif. `eslint-disable` et `eslint-disable-line` couvriraient un signalement posé
        // sur eux : il est posé au début du template.
        const checkReasons = (templateBody) => {
          for (const comment of templateBody.comments ?? []) {
            const directive = parseDirective(comment);
            if (directive == null || directive.reason.length > 0) {
              continue;
            }
            if (!directive.namesRule && !(directive.disablesAll && nativeLines.some(directive.covers))) {
              continue;
            }
            context.report({
              loc: directive.kind === "disable-next-line" ? comment.loc : templateBody.loc.start,
              messageId: "missingReason",
              data: { line: comment.loc.start.line.toString() }
            });
          }
        };

        return sourceCode.parserServices.defineTemplateBodyVisitor({
          // `rawName` garde la casse écrite : `<Button>` est un composant, `<button>` l'élément natif. Un `<a>` de SVG
          // n'est pas un lien HTML.
          VElement(node) {
            if (node.namespace === HTML_NAMESPACE && NATIVE_CONTROLS.includes(node.rawName)) {
              nativeLines.push(node.loc.start.line);
              context.report({
                node: node.startTag,
                messageId: "nativeControl",
                data: { name: node.rawName }
              });
            }
          },
          // Le template parcouru en entier : les lignes de ses éléments natifs sont connues.
          "VElement:exit"(node) {
            if (node === sourceCode.ast.templateBody) {
              checkReasons(node);
            }
          }
        });
      }
    }
  }
};
