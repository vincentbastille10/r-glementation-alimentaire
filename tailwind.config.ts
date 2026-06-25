import type { Config } from "tailwindcss";

// premium_corporate — institutional navy, blue/cyan accents (juridique, assurance,
// conformité, URSSAF, BTP, industrie). Locked after user validation.
const config: Config = {
  content: ["./app/**/*.{ts,tsx}", "./components/**/*.{ts,tsx}"],
  theme: {
    extend: {
      colors: {
        bg: "#101a2e",
        surface: "#13203a",
        "surface-2": "#182a4a",
        line: "rgba(124,148,180,0.18)",
        primary: "#2563eb",
        "primary-2": "#3b82f6",
        accent: "#0ea5e9",
        muted: "#9aa7be",
      },
      backgroundImage: {
        "premium-radial":
          "radial-gradient(1200px 600px at 50% -10%, rgba(37,99,235,0.28), transparent 60%), radial-gradient(900px 500px at 85% 5%, rgba(14,165,233,0.18), transparent 55%)",
        "primary-gradient": "linear-gradient(135deg, #2563eb 0%, #0ea5e9 100%)",
        "text-gradient": "linear-gradient(135deg, #93c5fd 0%, #7dd3fc 100%)",
      },
      boxShadow: {
        glow: "0 0 0 1px rgba(37,99,235,0.25), 0 20px 60px -20px rgba(37,99,235,0.45)",
      },
    },
  },
  plugins: [],
};

export default config;
