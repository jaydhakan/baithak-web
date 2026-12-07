import { ThemeChoice } from '@/components/ThemeChoice';
import { theme as tTheme } from '@/strings/common';

const t = { theme: tTheme };

export function ThemeBody() {
  return <ThemeChoice followAdmin={t.theme.followAdmin} label={t.theme.own} />;
}
