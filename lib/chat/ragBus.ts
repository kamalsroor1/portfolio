/**
 * Tiny bridge between the chat widget (React, always loaded) and the RAG 3D view
 * (three.js, lazy-loaded). Neither side imports the other.
 */
type FireListener = (question: string, found: boolean) => void;
type OpenListener = (open: boolean) => void;

const fireListeners = new Set<FireListener>();
const openListeners = new Set<OpenListener>();
let isOpen = false;

export const ragBus = {
  fire(question: string, found: boolean) {
    fireListeners.forEach((l) => l(question, found));
  },
  setOpen(open: boolean) {
    isOpen = open;
    openListeners.forEach((l) => l(open));
  },
  get open() {
    return isOpen;
  },
  onFire(l: FireListener) {
    fireListeners.add(l);
    return () => void fireListeners.delete(l);
  },
  onOpen(l: OpenListener) {
    openListeners.add(l);
    return () => void openListeners.delete(l);
  },
};
