import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";

const page = (file: string) => new URL(file, import.meta.url).pathname;

export default defineConfig({
  plugins: [react()],
  build: {
    rollupOptions: {
      input: {
        main: page("./index.html"),
        aiAgents: page("./ai-agents/index.html"),
        receptionist: page("./ai-agents/receptionist/index.html"),
        sales: page("./ai-agents/sales/index.html"),
        support: page("./ai-agents/customer-support/index.html"),
        admin: page("./ai-agents/administrative/index.html"),
        itops: page("./ai-agents/it-operations/index.html"),
        paymentFollowUp: page("./ai-agents/payment-follow-up/index.html"),
        technology: page("./technology-solutions/index.html"),
        industries: page("./industries/index.html"),
      },
    },
  },
});
