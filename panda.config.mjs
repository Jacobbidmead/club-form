import { defineConfig } from "@pandacss/dev";

import { breakpoints } from "./theme/breakpoints.mjs";

export default defineConfig({
  // Whether to use css reset
  preflight: true,

  // Where to look for your css declarations
  include: ["./apps/web/{app,components}/**/*.{js,jsx,ts,tsx}"],

  exclude: [],

  // Generate React layout components (Container, Flex, Grid, Stack, Box…) in styled-system/jsx
  jsxFramework: "react",

  patterns: {
    extend: {
      // Site-wide content container: full width on small screens, centred with growing side
      container: {
        transform(props) {
          return {
            position: "relative",
            width: "100%",
            maxWidth: "7xl",
            mx: "auto",
            px: { base: "4", tablet: "6", desktop: "10" },
            ...props,
          };
        },
      },
    },
  },

  theme: {
    breakpoints,
    extend: {
      tokens: {
        colors: {
          brand: { value: "#1769aa" },
          brandDark: { value: "#0f4f82" },
          surface: { value: "#f5f7fa" },
        },
      },
      recipes: {
        cta: {
          base: {
            alignItems: "center",
            borderRadius: "md",
            display: "inline-flex",
            fontWeight: "600",
            justifyContent: "center",
            textDecoration: "none",
            transition: "background 0.2s, color 0.2s, border-color 0.2s",
            _focusVisible: {
              outline: "3px solid",
              outlineColor: "brand",
              outlineOffset: "2px",
            },
          },
          variants: {
            variant: {
              primary: {
                background: "brand",
                color: "white",
                _hover: { background: "brandDark" },
              },
              secondary: {
                background: "transparent",
                border: "1px solid",
                borderColor: "brand",
                color: "brand",
                _hover: { background: "surface" },
              },
              quiet: {
                color: "brand",
                _hover: { color: "brandDark", textDecoration: "underline" },
              },
            },
            size: {
              sm: { fontSize: "sm", minH: "9", px: "3" },
              md: { fontSize: "md", minH: "11", px: "5" },
              lg: { fontSize: "lg", minH: "12", px: "6" },
            },
          },
          defaultVariants: {
            variant: "primary",
            size: "md",
          },
        },
      },
    },
  },

  outdir: "styled-system",
});
