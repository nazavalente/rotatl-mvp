import { useEffect, useRef } from 'react';

const FOCUSABLE_SELECTOR =
  'a[href], button:not([disabled]), textarea:not([disabled]), input:not([disabled]), select:not([disabled]), [tabindex]:not([tabindex="-1"])';

/**
 * Standard modal/panel keyboard accessibility: closes on Escape, traps Tab
 * focus inside the container while open, focuses the first control on open,
 * and restores focus to whatever triggered the modal on close.
 *
 * Usage: const containerRef = useModalA11y(isOpen, onClose);
 * Attach `ref={containerRef}` and `tabIndex={-1}` to the dialog container
 * (the panel itself, not the backdrop).
 */
export function useModalA11y(isOpen, onClose) {
  const containerRef = useRef(null);
  // Keep the latest onClose without making the effect below re-run every time
  // the caller passes a fresh inline arrow function - re-running it while the
  // modal is still open would re-focus the first control on every render.
  // Synced in its own effect (not during render) so a ref write never runs
  // before React has committed the render.
  const onCloseRef = useRef(onClose);
  useEffect(() => {
    onCloseRef.current = onClose;
  });

  useEffect(() => {
    if (!isOpen) return undefined;

    const previouslyFocused = document.activeElement;
    const container = containerRef.current;

    const getFocusable = () => Array.from(container?.querySelectorAll(FOCUSABLE_SELECTOR) || []);

    const firstFocusable = getFocusable()[0];
    (firstFocusable || container)?.focus();

    function handleKeyDown(event) {
      if (event.key === 'Escape') {
        event.stopPropagation();
        onCloseRef.current?.();
        return;
      }

      if (event.key !== 'Tab') return;

      const focusable = getFocusable();
      if (focusable.length === 0) return;

      const first = focusable[0];
      const last = focusable[focusable.length - 1];

      if (event.shiftKey && document.activeElement === first) {
        event.preventDefault();
        last.focus();
      } else if (!event.shiftKey && document.activeElement === last) {
        event.preventDefault();
        first.focus();
      }
    }

    document.addEventListener('keydown', handleKeyDown);

    return () => {
      document.removeEventListener('keydown', handleKeyDown);
      if (previouslyFocused instanceof HTMLElement) {
        previouslyFocused.focus();
      }
    };
  }, [isOpen]);

  return containerRef;
}
