// Keyboard shortcuts utility
export interface KeyboardShortcut {
  key: string;
  ctrl?: boolean;
  shift?: boolean;
  alt?: boolean;
  action: () => void;
  description: string;
}

export const setupKeyboardShortcuts = (shortcuts: KeyboardShortcut[]) => {
  const handleKeyDown = (e: KeyboardEvent) => {
    shortcuts.forEach((shortcut) => {
      const ctrlMatch = shortcut.ctrl === undefined || shortcut.ctrl === (e.ctrlKey || e.metaKey);
      const shiftMatch = shortcut.shift === undefined || shortcut.shift === e.shiftKey;
      const altMatch = shortcut.alt === undefined || shortcut.alt === e.altKey;
      const keyMatch = e.key.toLowerCase() === shortcut.key.toLowerCase();

      if (ctrlMatch && shiftMatch && altMatch && keyMatch) {
        e.preventDefault();
        shortcut.action();
      }
    });
  };

  window.addEventListener('keydown', handleKeyDown);
  return () => window.removeEventListener('keydown', handleKeyDown);
};

export const formatShortcut = (shortcut: KeyboardShortcut): string => {
  const parts = [];
  if (shortcut.ctrl) parts.push('Ctrl');
  if (shortcut.shift) parts.push('Shift');
  if (shortcut.alt) parts.push('Alt');
  parts.push(shortcut.key.toUpperCase());
  return parts.join('+');
};
