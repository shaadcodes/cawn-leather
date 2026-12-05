import { create } from "zustand";
import { persist } from "zustand/middleware";

export type CartMode = "sample" | "bulk";

export interface CartItem {
  productId: string;
  slug: string;
  name: string;
  collectionId: string;
  hideHex: string;
  samplePriceInr: number;
  moqUnits: number;
  leather: string;
  branding: "Blind Deboss" | "Gold Foil" | "No Branding";
  qty: number;
}

interface CartState {
  mode: CartMode;
  items: CartItem[];
  isOpen: boolean;
  setMode: (mode: CartMode) => void;
  setOpen: (open: boolean) => void;
  addItem: (item: Omit<CartItem, "qty">, qty?: number) => void;
  updateQty: (
    productId: string,
    leather: string,
    branding: string,
    delta: number,
  ) => void;
  removeItem: (productId: string, leather: string, branding: string) => void;
  clearCart: () => void;
}

const matchesVariant = (
  a: Pick<CartItem, "productId" | "leather" | "branding">,
  productId: string,
  leather: string,
  branding: string,
) =>
  a.productId === productId && a.leather === leather && a.branding === branding;

export const useCartStore = create<CartState>()(
  persist(
    (set, get) => ({
      mode: "bulk",
      items: [],
      isOpen: false,

      setMode: (mode) =>
        set((state) => ({
          mode,
          // Adjust quantities intelligently when switching between Sample (1-5) and Bulk (MOQ)
          items: state.items.map((item) => ({
            ...item,
            qty:
              mode === "sample"
                ? Math.min(item.qty, 5)
                : Math.max(item.qty, item.moqUnits),
          })),
        })),

      setOpen: (isOpen) => set({ isOpen }),

      addItem: (newItem, customQty) => {
        const { mode, items } = get();
        const defaultQty =
          customQty ?? (mode === "sample" ? 1 : newItem.moqUnits);
        const existingIndex = items.findIndex((i) =>
          matchesVariant(
            i,
            newItem.productId,
            newItem.leather,
            newItem.branding,
          ),
        );

        if (existingIndex > -1) {
          const updated = [...items];
          updated[existingIndex] = {
            ...updated[existingIndex],
            qty: updated[existingIndex].qty + defaultQty,
          };
          set({ items: updated, isOpen: true });
        } else {
          set({
            items: [...items, { ...newItem, qty: defaultQty }],
            isOpen: true,
          });
        }
      },

      updateQty: (productId, leather, branding, delta) =>
        set((state) => ({
          items: state.items
            .map((item) => {
              if (!matchesVariant(item, productId, leather, branding))
                return item;
              const minQty = state.mode === "sample" ? 1 : item.moqUnits;
              const step = state.mode === "sample" ? delta : delta * 10;
              const nextQty = item.qty + step;
              return nextQty < minQty ? null : { ...item, qty: nextQty };
            })
            .filter(Boolean) as CartItem[],
        })),

      removeItem: (productId, leather, branding) =>
        set((state) => ({
          items: state.items.filter(
            (item) => !matchesVariant(item, productId, leather, branding),
          ),
        })),

      clearCart: () => set({ items: [] }),
    }),
    {
      name: "cawn-leather-b2b-cart",
      partialize: (state) => ({ mode: state.mode, items: state.items }),
    },
  ),
);
