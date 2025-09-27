import { extendTheme } from "@chakra-ui/react";
const theme = extendTheme({
  colors: {
    textColor: "#9B9A96",
    headingColor: "#D6D4D0",
    brand: {
      50: "#e2fafe",
      100: "#beebf3",
      200: "#98ddea",
      300: "#71d0e2",
      400: "#50c3d9",
      500: "#3baabf",
      600: "#2c8495",
      700: "#1e5e6b",
      800: "#0c3941",
      900: "#0F4953",
    },
    accent: {
      50: "#fff2de",
      100: "#fcdcb3",
      200: "#f8c486",
      300: "#f4ac58",
      400: "#f1952a",
      500: "#d77b11",
      600: "#a7600b",
      700: "#784506",
      800: "#492800",
      900: "#F5B569",
    },
  },
});

export default theme;
