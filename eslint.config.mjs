import { dirname } from "path";
import { fileURLToPath } from "url";
import { FlatCompat } from "@eslint/eslintrc";

const __filename = fileURLToPath(import.meta.url);
const __dirname = dirname(__filename);

const compat = new FlatCompat({
  baseDirectory: __dirname,
});

const eslintConfig = [
  ...compat.extends("next/core-web-vitals", "next/typescript"),
  {
    rules: {
      // Menonaktifkan error untuk variabel yang tidak digunakan
      "@typescript-eslint/no-unused-vars": "off",
      
      // Menonaktifkan error untuk tanda kutip (") di dalam JSX
      "react/no-unescaped-entities": "off",
      
      // Menonaktifkan warning untuk dependency di useEffect
      "react-hooks/exhaustive-deps": "off"
    }
  }
];

export default eslintConfig;