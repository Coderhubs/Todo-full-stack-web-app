'use client';

import { ThemeProvider } from '../contexts/ThemeContext';
import { ReactNode } from 'react';

export default function ClientThemeProvider({ children }: { children: ReactNode }) {
  // Render the ThemeProvider directly, as it handles hydration internally now
  return <ThemeProvider>{children}</ThemeProvider>;
}