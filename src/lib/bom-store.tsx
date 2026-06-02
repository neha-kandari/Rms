"use client";

import {
  createContext,
  useCallback,
  useContext,
  useMemo,
  useReducer,
} from "react";
import type { BomItem, BomSession } from "./types";

/**
 * Session-scoped BOM state for an authenticated member, per the BRD.
 *
 * Important properties from the docs:
 *  - BOM is built on the kiosk session only; it does NOT persist between sessions.
 *  - Adding a product requires auth (mobile / email / member ID).
 *  - Delivery channels: email, whatsapp, dashboard.
 *
 * We intentionally do not persist this anywhere — closing the kiosk session
 * (idle timeout, sign-out) should clear it. The real implementation would
 * sync with the server on send.
 */

interface BomState extends BomSession {
  /** Whether the slide-in BOM drawer is open. UI-only state. */
  drawerOpen: boolean;
  /** Inline auth pending: product to add as soon as auth succeeds. */
  pendingAdd: string | null;
}

type BomAction =
  | { type: "auth/start"; identifier: string; memberId: string }
  | { type: "auth/clear" }
  | { type: "items/add"; productId: string }
  | { type: "items/remove"; productId: string }
  | { type: "items/note"; productId: string; note: string }
  | { type: "session/reset" }
  | { type: "drawer/open"; pendingAdd?: string | null }
  | { type: "drawer/close" }
  | { type: "pendingAdd/clear" };

const initialState: BomState = {
  memberId: null,
  identifier: null,
  items: [],
  startedAt: null,
  drawerOpen: false,
  pendingAdd: null,
};

function reducer(state: BomState, action: BomAction): BomState {
  switch (action.type) {
    case "auth/start":
      return {
        ...state,
        memberId: action.memberId,
        identifier: action.identifier,
        startedAt: state.startedAt ?? Date.now(),
      };
    case "auth/clear":
      return { ...initialState };
    case "items/add": {
      if (state.items.some((i) => i.productId === action.productId)) {
        return state;
      }
      const next: BomItem = {
        productId: action.productId,
        addedAt: Date.now(),
      };
      return {
        ...state,
        items: [...state.items, next],
        startedAt: state.startedAt ?? Date.now(),
      };
    }
    case "items/remove":
      return {
        ...state,
        items: state.items.filter((i) => i.productId !== action.productId),
      };
    case "items/note":
      return {
        ...state,
        items: state.items.map((i) =>
          i.productId === action.productId ? { ...i, note: action.note } : i
        ),
      };
    case "session/reset":
      return { ...initialState };
    case "drawer/open":
      return {
        ...state,
        drawerOpen: true,
        pendingAdd: action.pendingAdd ?? state.pendingAdd,
      };
    case "drawer/close":
      return { ...state, drawerOpen: false };
    case "pendingAdd/clear":
      return { ...state, pendingAdd: null };
    default:
      return state;
  }
}

interface BomContextValue extends BomState {
  isAuthenticated: boolean;
  has: (productId: string) => boolean;
  add: (productId: string) => void;
  remove: (productId: string) => void;
  setNote: (productId: string, note: string) => void;
  authenticate: (identifier: string) => void;
  signOut: () => void;
  reset: () => void;
  openDrawer: (pendingAdd?: string | null) => void;
  closeDrawer: () => void;
  clearPendingAdd: () => void;
}

const BomContext = createContext<BomContextValue | null>(null);

export function BomProvider({ children }: { children: React.ReactNode }) {
  const [state, dispatch] = useReducer(reducer, initialState);

  const has = useCallback(
    (productId: string) => state.items.some((i) => i.productId === productId),
    [state.items]
  );

  const add = useCallback((productId: string) => {
    dispatch({ type: "items/add", productId });
  }, []);

  const remove = useCallback((productId: string) => {
    dispatch({ type: "items/remove", productId });
  }, []);

  const setNote = useCallback((productId: string, note: string) => {
    dispatch({ type: "items/note", productId, note });
  }, []);

  const authenticate = useCallback((identifier: string) => {
    // Mock: derive a stable memberId from the identifier. In production this
    // comes from the Authentication Service.
    const memberId = `M-${identifier.replace(/\D/g, "").slice(-6).padStart(6, "0")}`;
    dispatch({ type: "auth/start", identifier, memberId });
  }, []);

  const signOut = useCallback(() => {
    dispatch({ type: "auth/clear" });
  }, []);

  const reset = useCallback(() => {
    dispatch({ type: "session/reset" });
  }, []);

  const openDrawer = useCallback((pendingAdd?: string | null) => {
    dispatch({ type: "drawer/open", pendingAdd: pendingAdd ?? null });
  }, []);

  const closeDrawer = useCallback(() => {
    dispatch({ type: "drawer/close" });
  }, []);

  const clearPendingAdd = useCallback(() => {
    dispatch({ type: "pendingAdd/clear" });
  }, []);

  const value = useMemo<BomContextValue>(
    () => ({
      ...state,
      isAuthenticated: state.memberId !== null,
      has,
      add,
      remove,
      setNote,
      authenticate,
      signOut,
      reset,
      openDrawer,
      closeDrawer,
      clearPendingAdd,
    }),
    [
      state,
      has,
      add,
      remove,
      setNote,
      authenticate,
      signOut,
      reset,
      openDrawer,
      closeDrawer,
      clearPendingAdd,
    ]
  );

  return <BomContext.Provider value={value}>{children}</BomContext.Provider>;
}

export function useBom(): BomContextValue {
  const ctx = useContext(BomContext);
  if (!ctx) {
    throw new Error("useBom must be used inside <BomProvider>");
  }
  return ctx;
}
