// Конфигурация тестов (Vitest использует этот файл вместо vite.config.js, поэтому npm run dev не зависит от vitest)
import { defineConfig } from "vitest/config";
import react from "@vitejs/plugin-react";

export default defineConfig({
  plugins: [react()],
  test: {
    environment: "jsdom",
    globals: true,
    setupFiles: "./src/tests/setup.js",
    include: ["src/tests/**/*.test.{js,jsx}"],
  },
});
