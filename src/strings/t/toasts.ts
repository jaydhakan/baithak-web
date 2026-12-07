import { messages } from '../messages';
export const toasts = {
  ...messages.toasts,
  imageSaved: 'Image saved · summary copied',
  shareFailed: 'Couldn’t share — try again',
  copied: 'Summary copied',
  copyFailed: 'Couldn’t copy',
  offlineReady: 'Ready to work offline',
} as const;
