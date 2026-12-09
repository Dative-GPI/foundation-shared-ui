// Une prop dont le défaut est `null` vaut `null` tant qu'on ne lui passe rien : son type doit le dire. Sans `| null`,
// Vue type la prop sans `null` (`{ type: Object as PropType<GroupFilters>, default: null }` donne `GroupFilters`) : le
// consommateur qui passe `null` (« pas de valeur », components.md) a une erreur de type, et le code qui la lit ignore
// qu'elle peut être `null`.

const isNullLiteral = (node) => node?.type === "Literal" && node.value === null && node.raw === "null";

// `default: null`, ou une fabrique qui renvoie null (`default: () => null`).
const isNullDefault = (node) => isNullLiteral(node)
  || (node?.type === "ArrowFunctionExpression" && isNullLiteral(node.body));

const propertyNamed = (object, name) => object.properties.find((property) =>
  property.type === "Property" && !property.computed && (property.key.name ?? property.key.value) === name);

// `PropType<X | null>`, `PropType<null>`, `PropType<any>` ou `PropType<unknown>` : le type admet `null`.
const typeAcceptsNull = (typeNode) => {
  if (typeNode?.type !== "TSAsExpression") {
    return false;
  }
  const annotation = typeNode.typeAnnotation;
  if (annotation.type !== "TSTypeReference" || annotation.typeName.name !== "PropType") {
    return false;
  }
  const argument = (annotation.typeArguments ?? annotation.typeParameters)?.params[0];
  const accepts = (node) => ["TSNullKeyword", "TSAnyKeyword", "TSUnknownKeyword"].includes(node.type);
  return argument != null && (accepts(argument) || (argument.type === "TSUnionType" && argument.types.some(accepts)));
};

export default {
  rules: {
    "null-default-props": {
      meta: {
        type: "problem",
        docs: {
          description: "Une prop dont le défaut est null déclare un PropType qui admet null."
        },
        messages: {
          missingNull: "La prop « {{name}} » vaut null par défaut : son type doit l'admettre (PropType<X | null>)."
        },
        schema: []
      },
      create(context) {
        return {
          // Les props d'un composant, et une définition partagée entre composants (`textFieldPropsDefinition`, components.md).
          "Property[key.name='props'] > ObjectExpression > Property > ObjectExpression, VariableDeclarator[id.name=/PropsDefinition$/] > ObjectExpression > Property > ObjectExpression"(definition) {
            const defaultProperty = propertyNamed(definition, "default");
            if (!defaultProperty || !isNullDefault(defaultProperty.value)) {
              return;
            }
            const typeProperty = propertyNamed(definition, "type");
            if (!typeAcceptsNull(typeProperty?.value)) {
              context.report({
                node: typeProperty ?? definition,
                messageId: "missingNull",
                data: { name: definition.parent.key.name ?? definition.parent.key.value }
              });
            }
          }
        };
      }
    }
  }
};
