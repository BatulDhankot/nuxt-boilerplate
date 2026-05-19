// @ts-check
import withNuxt from "./.nuxt/eslint.config.mjs";

export default withNuxt([
  {
    // Rules for all files
    rules: {
      // General JavaScript / Logic
      "no-console": process.env.NODE_ENV === "production" ? "error" : "warn",
      "no-debugger": process.env.NODE_ENV === "production" ? "error" : "warn",
      "prefer-const": "error",
      "no-var": "error",
      "eqeqeq": ["error", "always"],

      // Vue specific
      "vue/multi-word-component-names": "error",
      "vue/block-order": ["error", {
        "order": ["script", "template", "style"]
      }],
      "vue/component-name-in-template-casing": ["error", "PascalCase"],
      "vue/v-on-event-hyphenation": ["error", "always"],
      "vue/no-v-html": "warn",
      "vue/require-default-prop": "error",
      "vue/require-explicit-emits": "error",
      "vue/define-macros-order": ["error", {
        "order": ["defineOptions", "defineProps", "defineEmits", "defineSlots"]
      }],
    }
  },
  {
    // Allow single-word component names for pages and layouts
    files: ["app/pages/**/*.vue", "app/layouts/**/*.vue", "app/error.vue"],
    rules: {
      "vue/multi-word-component-names": "off",
    }
  },
  {
    // TypeScript specific rules that require type information
    files: ["**/*.ts", "**/*.tsx", "**/*.vue"],
    rules: {
      "@typescript-eslint/no-explicit-any": "warn",
      "@typescript-eslint/no-unused-vars": ["error", { 
        "argsIgnorePattern": "^_",
        "varsIgnorePattern": "^_"
      }],
      "@typescript-eslint/consistent-type-imports": ["error", {
        "prefer": "type-imports"
      }],
      "@typescript-eslint/no-empty-interface": "error",
      "@typescript-eslint/no-inferrable-types": "error"
    }
  }
]);

