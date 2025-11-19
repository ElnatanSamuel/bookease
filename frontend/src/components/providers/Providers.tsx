"use client";

import { ChakraProvider, extendTheme } from "@chakra-ui/react";
import { ThemeProvider } from "../../context/ThemeContext";
import { AuthProvider } from "../../context/AuthContext";
import { BookingProvider } from "../../context/BookingContext";
import { NotificationProvider } from "../../context/NotificationContext";

const chakraTheme = extendTheme({
  colors: {
    primary: {
      50: "#f0f9ff",
      100: "#e0f2fe",
      200: "#bae6fd",
      300: "#7dd3fc",
      400: "#38bdf8",
      500: "#0ea5e9",
      600: "#0284c7",
      700: "#0369a1",
      800: "#075985",
      900: "#0c4a6e",
    },
    secondary: {
      50: "#faf5ff",
      100: "#f3e8ff",
      200: "#e9d5ff",
      300: "#d8b4fe",
      400: "#c084fc",
      500: "#a855f7",
      600: "#9333ea",
      700: "#7e22ce",
      800: "#6b21a8",
      900: "#581c87",
    },
  },
  fonts: {
    heading: "var(--font-poppins)",
    body: "var(--font-inter)",
  },
  components: {
    Button: {
      baseStyle: {
        fontWeight: "500",
        borderRadius: "lg",
      },
      variants: {
        solid: {
          bg: "primary.500",
          color: "white",
          _hover: {
            bg: "primary.600",
          },
        },
      },
    },
  },
});

export function Providers({ children }: { children: React.ReactNode }) {
  return (
    <ChakraProvider theme={chakraTheme}>
      <ThemeProvider>
        <AuthProvider>
          <BookingProvider>
            <NotificationProvider>{children}</NotificationProvider>
          </BookingProvider>
        </AuthProvider>
      </ThemeProvider>
    </ChakraProvider>
  );
}
