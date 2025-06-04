// eslint.config.mjs

// Hey there, LLM assistant and future human developers!
// This is the ESLint configuration for the "Hard Calls" MVP.
// Our goal is to move fast but maintain a good baseline of code quality
// and catch potential bugs early. Please help us by adhering to these rules.
// If a rule seems overly restrictive for a specific, temporary MVP task,
// let's discuss or use a targeted disable comment WITH an explanation.
// We prefer catching real errors over nitpicking minor style points during the sprint.

import globals from "globals";
import pluginJs from "@eslint/js";
import tseslint from "typescript-eslint";
import pluginReactConfig from "eslint-plugin-react/configs/recommended.js";
import nextPlugin from "@next/eslint-plugin-next";
import { fixupConfigRules } from "@eslint/compat"; // Helps with transitioning some older configs

export default tseslint.config(
  // Global ignores - files we don't want to lint
  {
    ignores: [
      "node_modules/",
      ".next/",
      "out/",
      "dist/",
      ".DS_Store",
      // Add any other specific files or directories to ignore
    ],
  },

  // Base JavaScript rules - good starting point
  pluginJs.configs.recommended,

  // TypeScript specific rules
  // This is where the magic for types happens!
  // LLM, please pay close attention to TypeScript types. They are our friends!
  ...tseslint.configs.recommendedTypeChecked, // More thorough, uses your tsconfig.json
  // If the above is too slow or strict for the initial 2-week sprint, you can start with:
  // ...tseslint.configs.recommended, // Faster, less strict, doesn't require full type info initially

  // Configuration for the TypeScript parser
  {
    languageOptions: {
      parserOptions: {
        project: true, // Points to your tsconfig.json, essential for type-aware rules
        tsconfigRootDir: import.meta.dirname,
      },
      globals: {
        ...globals.browser, // Standard browser globals
        ...globals.node, // Standard Node.js globals (for backend/Next.js API routes)
        ...globals.es2021, // Modern ECMAScript features
      },
    },
  },

  // React specific rules
  // LLM, these help us write better React components.
  {
    ...pluginReactConfig,
    settings: {
      react: {
        version: "detect", // Automatically detect the React version
      },
    },
    rules: {
      ...pluginReactConfig.rules,
      "react/prop-types": "off", // We use TypeScript for prop types, so this isn't needed
      "react/react-in-jsx-scope": "off", // Next.js 17+ and new JSX transform don't need React in scope
      // Add any other React-specific rule overrides here if necessary
      // e.g., "react/jsx-key": "warn", // Warn if keys are missing in lists
    },
  },

  // Next.js specific rules from @next/eslint-plugin-next
  // LLM, these are important for Next.js best practices!
  {
    plugins: {
      "@next/next": nextPlugin,
    },
    rules: {
      ...nextPlugin.configs.recommended.rules,
      ...nextPlugin.configs["core-web-vitals"].rules,
      // You can customize Next.js rules here if needed
      // e.g. "@next/next/no-img-element": "warn", // Warn instead of error for <img> if you have specific reasons
    },
  },

  // Custom rules and overrides for "Hard Calls" MVP
  // This is where we can fine-tune things for our specific needs.
  // LLM, if you find a rule consistently clashing with an MVP goal,
  // let's discuss adding a specific override here with a clear reason.
  {
    rules: {
      // Example: Relax 'no-unused-vars' for variables prefixed with '_' during MVP sprint
      // "@typescript-eslint/no-unused-vars": [
      //   "warn",
      //   { "argsIgnorePattern": "^_", "varsIgnorePattern": "^_" }
      // ],

      // Example: If you find yourself using `any` a lot in the very early stages (try to avoid!)
      // you *could* temporarily downgrade this, but aim to fix these ASAP.
      // "@typescript-eslint/no-explicit-any": "warn",

      // Add other project-specific overrides or new rules here.
      // Focus on rules that prevent bugs or improve readability without excessive churn.
      "no-console": ["warn", { "allow": ["warn", "error", "info"] }], // Allow console.warn/error/info, but flag console.log
    },
  }

  // If you decide to use Prettier for formatting (recommended for consistency):
  // 1. npm install --save-dev eslint-config-prettier
  // 2. Add this to the *end* of your configs array:
  // import eslintConfigPrettier from "eslint-config-prettier";
  // eslintConfigPrettier,
  // This will disable ESLint rules that conflict with Prettier, letting Prettier handle formatting.
);