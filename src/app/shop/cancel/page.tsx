import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { XCircle, ArrowLeft, ShoppingBag } from "lucide-react";

export default function CancelPage() {
  return (
    <div className="min-h-screen bg-cream flex items-center justify-center p-4">
      <Card className="max-w-lg w-full border-cream">
        <CardContent className="p-8 text-center">
          <div className="w-20 h-20 bg-rose/10 rounded-full flex items-center justify-center mx-auto mb-6">
            <XCircle className="h-10 w-10 text-rose" />
          </div>

          <h1 className="text-3xl font-serif text-brown mb-4">
            Order Cancelled
          </h1>

          <p className="text-brown-light mb-8">
            Your order was not completed. Don&apos;t worry - your cart items are
            still saved if you&apos;d like to try again.
          </p>

          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button
              asChild
              className="bg-rose hover:bg-rose-dark text-white"
            >
              <Link href="/shop/cart">
                <ArrowLeft className="mr-2 h-4 w-4" />
                Return to Cart
              </Link>
            </Button>
            <Button
              asChild
              variant="outline"
              className="border-brown text-brown hover:bg-brown hover:text-white"
            >
              <Link href="/shop">
                <ShoppingBag className="mr-2 h-4 w-4" />
                Continue Shopping
              </Link>
            </Button>
          </div>

          <p className="text-xs text-brown-light mt-6">
            Having trouble?{" "}
            <Link href="/contact" className="text-rose hover:underline">
              Contact us for help
            </Link>
          </p>
        </CardContent>
      </Card>
    </div>
  );
}
