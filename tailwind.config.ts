import type { Config } from "tailwindcss";
const withMT = require("@material-tailwind/react/utils/withMT");
const twColors = require("tailwindcss/colors");
const config: Config = withMT({
  darkMode: 'class',
  content: [
    "./src/pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      // withMT replaces the default palette; restore the scales used by newer components.
      colors: {
        stone: twColors.stone,
        zinc: twColors.zinc,
        emerald: twColors.emerald,
        sky: twColors.sky,
      },
      backgroundImage: {
        "gradient-radial": "radial-gradient(var(--tw-gradient-stops))",
        "gradient-conic":
          "conic-gradient(from 180deg at 50% 50%, var(--tw-gradient-stops))",
      },
      screens: {
        '3xl': '2020px',  // You can set this to any pixel value
      },
    },
  },
  plugins: [
    require('@tailwindcss/line-clamp'),
  ],
});



export default config;
