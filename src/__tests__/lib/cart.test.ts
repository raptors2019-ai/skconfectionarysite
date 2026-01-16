import { useCartStore } from "@/lib/store/cart";
import { Id } from "../../../convex/_generated/dataModel";

// Mock zustand persist middleware
jest.mock("zustand/middleware", () => ({
  persist: (config: any) => config,
}));

describe("Cart Store", () => {
  beforeEach(() => {
    // Reset store state before each test
    useCartStore.setState({ items: [] });
  });

  const mockProductId = "k1752k2yjk9qf6d9r1y0dh7x7s6qwwx5" as Id<"products">;
  const mockItem = {
    productId: mockProductId,
    name: "Test Cake",
    price: 50,
    image: "test.jpg",
  };

  describe("addItem", () => {
    it("should add a new item to the cart", () => {
      useCartStore.getState().addItem(mockItem);

      const items = useCartStore.getState().items;
      expect(items).toHaveLength(1);
      expect(items[0].name).toBe("Test Cake");
      expect(items[0].quantity).toBe(1);
    });

    it("should increment quantity if item already exists", () => {
      useCartStore.getState().addItem(mockItem);
      useCartStore.getState().addItem(mockItem);

      const items = useCartStore.getState().items;
      expect(items).toHaveLength(1);
      expect(items[0].quantity).toBe(2);
    });

    it("should add item with custom quantity", () => {
      useCartStore.getState().addItem({ ...mockItem, quantity: 3 });

      const items = useCartStore.getState().items;
      expect(items[0].quantity).toBe(3);
    });

    it("should treat items with different variants as separate items", () => {
      useCartStore.getState().addItem({ ...mockItem, variant: "Small" });
      useCartStore.getState().addItem({ ...mockItem, variant: "Large" });

      const items = useCartStore.getState().items;
      expect(items).toHaveLength(2);
    });
  });

  describe("removeItem", () => {
    it("should remove item from cart", () => {
      useCartStore.getState().addItem(mockItem);
      useCartStore.getState().removeItem(mockProductId);

      const items = useCartStore.getState().items;
      expect(items).toHaveLength(0);
    });

    it("should only remove item with matching variant", () => {
      useCartStore.getState().addItem({ ...mockItem, variant: "Small" });
      useCartStore.getState().addItem({ ...mockItem, variant: "Large" });
      useCartStore.getState().removeItem(mockProductId, "Small");

      const items = useCartStore.getState().items;
      expect(items).toHaveLength(1);
      expect(items[0].variant).toBe("Large");
    });
  });

  describe("updateQuantity", () => {
    it("should update item quantity", () => {
      useCartStore.getState().addItem(mockItem);
      useCartStore.getState().updateQuantity(mockProductId, 5);

      const items = useCartStore.getState().items;
      expect(items[0].quantity).toBe(5);
    });

    it("should remove item if quantity is set to 0", () => {
      useCartStore.getState().addItem(mockItem);
      useCartStore.getState().updateQuantity(mockProductId, 0);

      const items = useCartStore.getState().items;
      expect(items).toHaveLength(0);
    });
  });

  describe("clearCart", () => {
    it("should remove all items from cart", () => {
      useCartStore.getState().addItem(mockItem);
      useCartStore.getState().addItem({ ...mockItem, productId: "other" as Id<"products">, name: "Other Cake" });
      useCartStore.getState().clearCart();

      const items = useCartStore.getState().items;
      expect(items).toHaveLength(0);
    });
  });

  describe("getTotal", () => {
    it("should calculate total correctly", () => {
      useCartStore.getState().addItem({ ...mockItem, price: 50, quantity: 2 });
      useCartStore.getState().addItem({
        ...mockItem,
        productId: "other" as Id<"products">,
        price: 30,
        quantity: 1,
      });

      const total = useCartStore.getState().getTotal();
      expect(total).toBe(130); // (50 * 2) + (30 * 1)
    });

    it("should return 0 for empty cart", () => {
      const total = useCartStore.getState().getTotal();
      expect(total).toBe(0);
    });
  });

  describe("getItemCount", () => {
    it("should return total number of items", () => {
      useCartStore.getState().addItem({ ...mockItem, quantity: 3 });
      useCartStore.getState().addItem({
        ...mockItem,
        productId: "other" as Id<"products">,
        quantity: 2,
      });

      const count = useCartStore.getState().getItemCount();
      expect(count).toBe(5);
    });
  });
});
