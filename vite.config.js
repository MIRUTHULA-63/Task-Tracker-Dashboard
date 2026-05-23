import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";

export default defineConfig({
  base: "/task_tracker_dashboard",
  plugins: [react()],
});
