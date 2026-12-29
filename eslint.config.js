export default [
  { ignores: [".skills/**", ".revolte/**"] },
  {
    rules: {
      "no-undef": "error",
      "no-unused-vars": "error",
      "no-unreachable": "error",
      "no-dupe-keys": "error",
      eqeqeq: "error",
    },
  },
  {
    files: ["public/app.js"],
    languageOptions: { globals: { document: "readonly" } },
  },
  {
    files: ["server.js"],
    languageOptions: { globals: { console: "readonly" } },
  },
];
