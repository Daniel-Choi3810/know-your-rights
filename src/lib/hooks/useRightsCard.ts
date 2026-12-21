import { useCallback, useEffect, useRef, useState } from "preact/hooks";

interface UseRightsCardReturn {
  isOpen: boolean;
  open: () => void;
  close: () => void;
  fabRef: preact.RefObject<HTMLButtonElement>;
  modalRef: preact.RefObject<HTMLDivElement>;
  closeBtnRef: preact.RefObject<HTMLButtonElement>;
}

const FOCUSABLE_SELECTOR =
  'button, [href], input, select, textarea, [tabindex]:not([tabindex="-1"])';

export function useRightsCard(): UseRightsCardReturn {
  const [isOpen, setIsOpen] = useState(false);
  const hasBeenOpenedRef = useRef(false);
  const fabRef = useRef<HTMLButtonElement>(null);
  const modalRef = useRef<HTMLDivElement>(null);
  const closeBtnRef = useRef<HTMLButtonElement>(null);

  const close = useCallback(() => {
    setIsOpen(false);
    // Pop the history entry we pushed, if it's ours
    if (history.state?.rightsCardOpen) {
      history.back();
    }
  }, []);

  const open = useCallback(() => {
    setIsOpen(true);
    hasBeenOpenedRef.current = true;
    history.pushState({ rightsCardOpen: true }, "");
  }, []);

  // Handle browser Back/Forward button
  useEffect(() => {
    function onPopState(e: PopStateEvent) {
      if (e.state?.rightsCardOpen) {
        // Forward into a rightsCardOpen entry — reopen the modal
        setIsOpen(true);
        hasBeenOpenedRef.current = true;
      } else {
        // Back away from a rightsCardOpen entry — close without calling history.back
        setIsOpen(false);
      }
    }
    window.addEventListener("popstate", onPopState);
    return () => window.removeEventListener("popstate", onPopState);
  }, []);

  // Scroll lock
  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "";
    }
    return () => {
      document.body.style.overflow = "";
    };
  }, [isOpen]);

  // Focus management: focus close button on open, restore FAB on close
  useEffect(() => {
    if (isOpen) {
      requestAnimationFrame(() => {
        closeBtnRef.current?.focus();
      });
    } else if (hasBeenOpenedRef.current) {
      // Only restore focus after an actual open→close transition
      fabRef.current?.focus();
    }
  }, [isOpen]);

  // Escape key + focus trap
  useEffect(() => {
    if (!isOpen) return;

    function onKeyDown(e: KeyboardEvent) {
      if (e.key === "Escape") {
        close();
        return;
      }

      if (e.key === "Tab") {
        const modal = modalRef.current;
        if (!modal) return;
        const focusable = Array.from(
          modal.querySelectorAll<HTMLElement>(FOCUSABLE_SELECTOR),
        );
        if (focusable.length === 0) return;

        const first = focusable[0];
        const last = focusable[focusable.length - 1];
        if (!first || !last) return;

        if (e.shiftKey && document.activeElement === first) {
          e.preventDefault();
          last.focus();
        } else if (!e.shiftKey && document.activeElement === last) {
          e.preventDefault();
          first.focus();
        }
      }
    }

    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [isOpen, close]);

  return { isOpen, open, close, fabRef, modalRef, closeBtnRef };
}
