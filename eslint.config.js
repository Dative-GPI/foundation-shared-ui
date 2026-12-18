import tseslint from "typescript-eslint";
import pluginVue from "eslint-plugin-vue";
import trKebabCaseRule from './dev/eslint/rules/eslint-plugin-tr-kebab-case.js';
import nullDefaultPropsRule from './dev/eslint/rules/eslint-plugin-null-default-props.js';
import noNativeControlsRule from './dev/eslint/rules/eslint-plugin-no-native-controls.js';

export default tseslint.config(
  // eslint.configs.recommended,
  ...tseslint.configs.recommended,
  ...pluginVue.configs["flat/essential"],
  {
    plugins: {
      'typescript-eslint': tseslint.plugin,
      'tr-kebab-case': trKebabCaseRule,
      'null-default-props': nullDefaultPropsRule,
      'no-native-controls': noNativeControlsRule,
    },
    languageOptions: {
      parserOptions: {
        parser: tseslint.parser,
        // Aucune règle active ne lit les types : sans projectService, le lint ne construit pas de programme TypeScript
        // (11 s au lieu de 149 s). Le remettre avec la première règle typée (`recommendedTypeChecked`, `strict-boolean-expressions`…).
        extraFileExtensions: ['.vue'],
        sourceType: 'module',
      },
    },
  },
  {
    ignores: [
      '**/dist',
      '**/build',
      '**/coverage',
      '**/public',
      '**/eslint.config.js',
      '**/tsconfig.json',
      '**/vite.config.ts',
      '**/tsconfig.app.json',
      '**/tsconfig.node.json',
      '**/storybook-static',
      '.verify-logs'
    ],
  },
  {
    rules: {
      "@typescript-eslint/no-explicit-any": "off",
      "@typescript-eslint/no-empty-object-type": "off",
      "@typescript-eslint/no-unsafe-function-type": "off",
      "@typescript-eslint/consistent-type-imports": "error",
      "curly": ["error", "all"],
      "vue/html-indent": ["error", 2, {
        "baseIndent": 1,
        "closeBracket": 0,
        "attribute": 1,
        "alignAttributesVertically": true,
        "ignores": []
      }],
      "vue/script-indent": ["error", 2, {
        "baseIndent": 0,
        "switchCase": 1,
        "ignores": []
      }],
      "vue/require-v-for-key": "off",
      "vue/require-explicit-emits": "error",
      // Une prop requise n'a pas de défaut : il ne servirait qu'à masquer son oubli (Vue avertit, puis l'applique).
      "vue/no-required-prop-with-default": "error",
      "quotes": ["error", "double", { "avoidEscape": true }],
      "eqeqeq": ["error", "always", { "null": "ignore" }],
      // La lib tourne chez les consommateurs : pas de console.log de mise au point (warn et error restent permis).
      "no-console": ["error", { "allow": ["warn", "error"] }],
      // « inner » ne dit rien : une copie locale d'une valeur s'appelle actualX, un état d'affichage par ce qu'il est
      // (displayedMonth). `innerAttrs`, les attributs de l'élément intérieur (pendant de `rootAttrs`), reste.
      "no-restricted-syntax": ["error",
        { selector: "VariableDeclarator[id.name=/^inner(?!Attrs$)[A-Z]/], FunctionDeclaration[id.name=/^inner(?!Attrs$)[A-Z]/]", message: "Pas de nom inner… : actualX pour une copie locale d'une valeur, ou un nom qui dit ce que c'est (displayedMonth)." },
        // L'absence de valeur s'écrit null (components.md). Un undefined plus profond reste permis : le type des classes
        // de Vue (`Record<string, boolean | null | undefined>`) l'exige.
        { selector: "TSTypeReference[typeName.name='PropType'] > TSTypeParameterInstantiation > TSUndefinedKeyword, TSTypeReference[typeName.name='PropType'] > TSTypeParameterInstantiation > TSUnionType > TSUndefinedKeyword", message: "Une prop absente vaut null : PropType<X | null>, pas undefined." },
        { selector: "Property[key.name='props'] Property[key.name='default'][value.type='Identifier'][value.name='undefined']", message: "Une prop absente vaut null : default: null, pas undefined." },
        { selector: "LogicalExpression[operator='??'][right.type='Identifier'][right.name='undefined']", message: "Pas de ?? undefined : une API qui refuse null se corrige à la source ; pour un type de Vuetify, toVuetify (utils/vuetify)." }
      ],
      // Les props se lisent par props.x (props renvoyé par setup) : typé avec les défauts appliqués, contrairement à $props.
      "vue/no-restricted-syntax": ["error",
        { selector: "Identifier[name='$props']", message: "Lire une prop par props.x (setup renvoie props), pas $props.x." },
        { selector: "LogicalExpression[operator='??'][right.type='Identifier'][right.name='undefined']", message: "Pas de ?? undefined : une API qui refuse null se corrige à la source ; pour un type de Vuetify, toVuetify (utils/vuetify)." },
        { selector: "VSlotScopeExpression > Identifier[name='props'], VSlotScopeExpression > ObjectPattern > Property[shorthand=true] > Identifier.value[name='props']", message: "Une variable de slot nommée props masque les props du composant : la renommer ({ props: activatorProps })." }
      ],
      "vue/custom-event-name-casing": ["error", "camelCase", { "ignores": ["/^[a-z]+(:[a-z][a-zA-Z0-9]*)?$/"] }],
      "vue/match-component-file-name": ["error", { "extensions": ["vue"], "shouldMatchCase": true }],
      "vue/valid-v-slot": "off",
      "vue/no-dupe-keys": "off",
      "vue/return-in-computed-property": "off",
      "vue/multi-word-component-names": 'off',
      "vue/first-attribute-linebreak": ["error", {
        "singleline": "below",
        "multiline": "below"
      }],
      "vue/max-attributes-per-line": ["error", {
        "singleline": {
          "max": 1
        },
        "multiline": {
          "max": 1
        }
      }],
      "vue/html-closing-bracket-newline": ["error", {
        "singleline": "never",
        "multiline": "always",
        "selfClosingTag": {
          "singleline": "never",
          "multiline": "always"
        }
      }],
      'tr-kebab-case/tr-kebab-case-tr': 'error',
      'null-default-props/null-default-props': 'error',
    },
  },
  {
    // Un composant, et un exemple de story qui s'écrit comme lui (stories.md), utilise les contrôles de la lib, pas un
    // élément natif habillé à la main (components.md, « Affichage »).
    files: ["src/**/*.vue", "dev/storybook/src/**/*.vue"],
    rules: {
      'no-native-controls/no-native-controls': 'error',
    },
  },
  {
    // Le template d'une story s'écrit entre accents graves, même sur une ligne : ses attributs ont des guillemets doubles.
    files: ["dev/storybook/**"],
    rules: {
      "quotes": ["error", "double", { "avoidEscape": true, "allowTemplateLiterals": true }]
    },
  },
  {
    // L'exemple qui montre v-text sur FSSpan. Ailleurs, v-text remplacerait le contenu d'un composant.
    files: ["dev/storybook/src/stories/shared/global/examples/TextsVTextDirective.vue"],
    rules: {
      "vue/no-v-text-v-html-on-component": ["error", { "allow": ["FSSpan"] }]
    },
  },
  {
    // Un script Node écrit son résultat dans la console.
    files: ["dev/storybook/scripts/**"],
    rules: {
      "no-console": "off"
    },
  }
);