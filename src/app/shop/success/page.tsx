"use client";

import { Suspense, useEffect } from "react";
import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { CheckCircle, Home, ShoppingBag } from "lucide-react";
import { useCartStore } from "@/lib/store/cart";

function SuccessContent() {
  const searchParams = useSearchParams();
  const sessionId = searchParams.get("session_id");
  const clearCart = useCartStore((state) => state.clearCart);

  useEffect(() => {
    // Clear the cart after successful checkout
    if (sessionId) {
      clearCart();
    }
  }, [sessionId, clearCart]);

  return (
    <Card className="max-w-lg w-full border-cream">
      <CardContent className="p-8 text-center">
        <div className="w-20 h-20 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-6">
          <CheckCircle className="h-10 w-10 text-green-600" />
        </div>

        <h1 className="text-3xl font-serif text-brown mb-4">
          Thank You for Your Order!
        </h1>

        <p className="text-brown-light mb-6">
          Your order has been successfully placed. We&apos;ve sent a
          confirmation email with your order details.
        </p>

        <div className="bg-cream rounded-lg p-4 mb-8 text-left">
          <h2 className="font-medium text-brown mb-2">What&apos;s Next?</h2>
          <ul className="text-sm text-brown-light space-y-2">
            <li>
              You&apos;ll receive an email confirmation shortly
            </li>
            <li>
              We&apos;ll contact you when your order is ready for pickup
            </li>
            <li>
              For delivery orders, we&apos;ll confirm delivery details via
              email
            </li>
          </ul>
        </div>

        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <Button
            asChild
            className="bg-rose hover:bg-rose-dark text-white"
          >
            <Link href="/">
              <Home className="mr-2 h-4 w-4" />
              Back to Home
            </Link>
          </Button>
          <Button
            asChild
            variant="outline"
            className="border-rose text-rose hover:bg-rose hover:text-white"
          >
            <Link href="/shop">
              <ShoppingBag className="mr-2 h-4 w-4" />
              Continue Shopping
            </Link>
          </Button>
        </div>

        <p className="text-xs text-brown-light mt-6">
          Questions about your order?{" "}
          <Link href="/contact" className="text-rose hover:underline">
            Contact us
          </Link>
        </p>
      </CardContent>
    </Card>
  );
}

export default function SuccessPage() {
  return (
    <div className="min-h-screen bg-cream flex items-center justify-center p-4">
      <Suspense
        fallback={
          <Card className="max-w-lg w-full border-cream">
            <CardContent className="p-8 text-center">
              <div className="animate-pulse">Loading...</div>
            </CardContent>
          </Card>
        }
      >
        <SuccessContent />
      </Suspense>
    </div>
  );
}
