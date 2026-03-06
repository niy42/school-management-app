"use client";

import { CacheProvider } from "@emotion/react";
import { ThemeProvider } from "@mui/material/styles";
import CssBaseline from "@mui/material/CssBaseline";
import createEmotionCache from "./createEmotionCache";
import { ModalProvider } from "@/modules/shared/component/ModalProvider/modalProvider";
import { Suspense } from "react";

import theme from "@/theme/muiTheme";

import { LocalizationProvider } from "@mui/x-date-pickers/LocalizationProvider";
import { AdapterDayjs } from "@mui/x-date-pickers/AdapterDayjs";

const clientSideEmotionCache = createEmotionCache();

export function Providers({
  children,
  emotionCache = clientSideEmotionCache,
}: {
  children: React.ReactNode;
  emotionCache?: ReturnType<typeof createEmotionCache>;
}) {
  return (
    <CacheProvider value={emotionCache}>
      <ThemeProvider theme={theme}>
        <LocalizationProvider dateAdapter={AdapterDayjs}>
          <Suspense fallback={<div>Loading...</div>}>
            <CssBaseline />
            <ModalProvider />
            {children}
          </Suspense>
        </LocalizationProvider>
      </ThemeProvider>
    </CacheProvider>
  );
}
