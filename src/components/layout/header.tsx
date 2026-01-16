"use client";

import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";
import { useState, useEffect } from "react";
import { Menu, ShoppingBag, Phone, ChevronDown } from "lucide-react";
import { Button } from "@/components/ui/button";
import {
  Sheet,
  SheetContent,
  SheetTrigger,
  SheetClose,
  SheetTitle,
} from "@/components/ui/sheet";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { useCartStore } from "@/lib/store/cart";
import { cn } from "@/lib/utils";

const navigation = [
  { name: "Home", href: "/" },
  {
    name: "Cakes",
    href: "/cakes",
    children: [
      { name: "Wedding Cakes", href: "/cakes/wedding-cakes" },
      { name: "Celebration Cakes", href: "/cakes/celebration-cakes" },
      { name: "Flavours", href: "/cakes/flavours" },
      { name: "Pricing", href: "/cakes/pricing" },
    ],
  },
  {
    name: "Desserts",
    href: "/desserts",
    children: [
      { name: "Menu", href: "/desserts/menu" },
      { name: "Packages", href: "/desserts/packages" },
    ],
  },
  { name: "Contact", href: "/contact" },
  { name: "Shop", href: "/shop" },
];

export function Header() {
  const pathname = usePathname();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [hidden, setHidden] = useState(false);
  const [lastScrollY, setLastScrollY] = useState(0);
  const itemCount = useCartStore((state) => state.getItemCount());

  useEffect(() => {
    const handleScroll = () => {
      const currentScrollY = window.scrollY;

      // Add glass effect when scrolled
      setScrolled(currentScrollY > 20);

      // Hide/show on scroll direction (only after scrolling past 100px)
      if (currentScrollY > 100) {
        setHidden(currentScrollY > lastScrollY && currentScrollY > 200);
      } else {
        setHidden(false);
      }

      setLastScrollY(currentScrollY);
    };

    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, [lastScrollY]);

  return (
    <header
      className={cn(
        "sticky top-0 z-50 w-full transition-all duration-500",
        hidden && "-translate-y-full"
      )}
    >
      {/* Top Banner */}
      <div className={cn(
        "bg-gradient-to-r from-rose via-rose-dark to-rose text-white py-2.5 text-center text-sm transition-all duration-300",
        scrolled && "py-2"
      )}>
        <div className="container flex items-center justify-center gap-2">
          <div className="hidden sm:flex items-center gap-2">
            <span className="text-gold">✦</span>
            <span className="font-medium tracking-wide">Handcrafted with Love in Brampton</span>
            <span className="text-gold">✦</span>
          </div>
          <span className="hidden sm:block mx-4 text-white/40">|</span>
          <a href="tel:4162622661" className="flex items-center gap-2 hover:text-gold transition-colors">
            <Phone className="h-3.5 w-3.5" />
            <span className="font-medium">(416) 262-2661</span>
          </a>
        </div>
      </div>

      {/* Main Header */}
      <div
        className={cn(
          "bg-white border-b border-cream transition-all duration-300",
          scrolled && "glass shadow-elegant"
        )}
      >
        <div className="container mx-auto px-4">
          <div className={cn(
            "flex items-center justify-between transition-all duration-300",
            scrolled ? "h-16" : "h-20"
          )}>
            {/* Logo */}
            <Link href="/" className="flex items-center group">
              <Image
                src="/images/logo/logo.png"
                alt="SK Confectionery"
                width={120}
                height={94}
                className={cn(
                  "w-auto transition-all duration-300 group-hover:scale-105",
                  scrolled ? "h-12" : "h-16"
                )}
                priority
              />
            </Link>

            {/* Desktop Navigation */}
            <nav className="hidden md:flex items-center gap-1">
              {navigation.map((item) =>
                item.children ? (
                  <DropdownMenu key={item.name}>
                    <DropdownMenuTrigger asChild>
                      <Button
                        variant="ghost"
                        className={cn(
                          "flex items-center gap-1 text-brown font-medium transition-all duration-300",
                          "hover:text-rose hover:bg-transparent",
                          "relative after:absolute after:bottom-1 after:left-1/2 after:-translate-x-1/2 after:w-0 after:h-0.5 after:bg-gold after:transition-all after:duration-300",
                          "hover:after:w-3/4",
                          pathname.startsWith(item.href) && "text-rose after:w-3/4"
                        )}
                      >
                        {item.name}
                        <ChevronDown className="h-4 w-4 transition-transform duration-200 group-data-[state=open]:rotate-180" />
                      </Button>
                    </DropdownMenuTrigger>
                    <DropdownMenuContent
                      align="center"
                      className="w-52 p-2 glass border-cream/50 shadow-elegant-lg animate-fade-in-down"
                    >
                      {item.children.map((child, index) => (
                        <DropdownMenuItem key={child.name} asChild>
                          <Link
                            href={child.href}
                            className={cn(
                              "w-full cursor-pointer py-2.5 px-3 rounded-md transition-all duration-200",
                              "hover:bg-rose/10 hover:text-rose hover:pl-4",
                              pathname === child.href && "text-rose bg-rose/5 font-medium",
                              `animation-delay-${index * 100}`
                            )}
                          >
                            {child.name}
                          </Link>
                        </DropdownMenuItem>
                      ))}
                    </DropdownMenuContent>
                  </DropdownMenu>
                ) : (
                  <Link
                    key={item.name}
                    href={item.href}
                    className={cn(
                      "px-4 py-2 text-sm font-medium text-brown transition-all duration-300",
                      "hover:text-rose",
                      "relative after:absolute after:bottom-0 after:left-1/2 after:-translate-x-1/2 after:w-0 after:h-0.5 after:bg-gold after:transition-all after:duration-300",
                      "hover:after:w-3/4",
                      pathname === item.href && "text-rose after:w-3/4"
                    )}
                  >
                    {item.name}
                  </Link>
                )
              )}
            </nav>

            {/* Right Side Actions */}
            <div className="flex items-center gap-3">
              {/* CTA Button - Desktop only */}
              <Button
                asChild
                className="hidden lg:flex bg-rose hover:bg-rose-dark text-white shadow-elegant hover:shadow-elegant-lg transition-all duration-300 hover:-translate-y-0.5"
              >
                <Link href="/contact">Get a Quote</Link>
              </Button>

              {/* Cart */}
              <Link
                href="/shop/cart"
                className="relative p-2.5 text-brown hover:text-rose transition-all duration-300 hover:scale-110 rounded-full hover:bg-rose/5"
              >
                <ShoppingBag className="h-5 w-5" />
                {itemCount > 0 && (
                  <span className="absolute -top-0.5 -right-0.5 bg-gold text-brown text-xs font-bold rounded-full h-5 w-5 flex items-center justify-center animate-scale-in shadow-gold">
                    {itemCount}
                  </span>
                )}
              </Link>

              {/* Mobile Menu */}
              <Sheet open={mobileMenuOpen} onOpenChange={setMobileMenuOpen}>
                <SheetTrigger asChild className="md:hidden">
                  <Button
                    variant="ghost"
                    size="icon"
                    className="text-brown hover:text-rose hover:bg-rose/5 transition-colors"
                  >
                    <Menu className="h-6 w-6" />
                    <span className="sr-only">Open menu</span>
                  </Button>
                </SheetTrigger>
                <SheetContent
                  side="right"
                  className="w-[300px] sm:w-[350px] glass border-l-cream/50"
                >
                  <SheetTitle className="sr-only">Navigation Menu</SheetTitle>

                  {/* Mobile Logo */}
                  <div className="flex justify-center py-6 border-b border-cream/50">
                    <Image
                      src="/images/logo/logo.png"
                      alt="SK Confectionery"
                      width={100}
                      height={78}
                      className="h-14 w-auto"
                    />
                  </div>

                  <nav className="flex flex-col gap-2 mt-6">
                    {navigation.map((item, itemIndex) =>
                      item.children ? (
                        <div
                          key={item.name}
                          className="space-y-1 animate-fade-in-up"
                          style={{ animationDelay: `${itemIndex * 100}ms` }}
                        >
                          <div className="font-serif text-lg text-brown px-4 py-2 flex items-center gap-2">
                            <span className="text-gold text-sm">✦</span>
                            {item.name}
                          </div>
                          <div className="pl-4 space-y-1">
                            {item.children.map((child) => (
                              <SheetClose asChild key={child.name}>
                                <Link
                                  href={child.href}
                                  className={cn(
                                    "block px-4 py-2.5 text-sm text-brown-light rounded-lg transition-all duration-200",
                                    "hover:text-rose hover:bg-rose/5 hover:pl-6",
                                    pathname === child.href && "text-rose bg-rose/5 font-medium"
                                  )}
                                >
                                  {child.name}
                                </Link>
                              </SheetClose>
                            ))}
                          </div>
                        </div>
                      ) : (
                        <SheetClose asChild key={item.name}>
                          <Link
                            href={item.href}
                            className={cn(
                              "px-4 py-3 text-lg font-serif text-brown rounded-lg transition-all duration-200 animate-fade-in-up",
                              "hover:text-rose hover:bg-rose/5",
                              "flex items-center gap-2",
                              pathname === item.href && "text-rose bg-rose/5"
                            )}
                            style={{ animationDelay: `${itemIndex * 100}ms` }}
                          >
                            <span className="text-gold text-sm">✦</span>
                            {item.name}
                          </Link>
                        </SheetClose>
                      )
                    )}
                  </nav>

                  {/* Mobile CTA */}
                  <div className="mt-8 px-4 animate-fade-in-up animation-delay-500">
                    <SheetClose asChild>
                      <Button
                        asChild
                        className="w-full bg-rose hover:bg-rose-dark text-white shadow-elegant"
                      >
                        <Link href="/contact">Request a Quote</Link>
                      </Button>
                    </SheetClose>
                  </div>

                  {/* Mobile Contact */}
                  <div className="mt-6 px-4 text-center animate-fade-in-up animation-delay-700">
                    <a
                      href="tel:4162622661"
                      className="text-sm text-brown-light hover:text-rose transition-colors flex items-center justify-center gap-2"
                    >
                      <Phone className="h-4 w-4" />
                      (416) 262-2661
                    </a>
                  </div>
                </SheetContent>
              </Sheet>
            </div>
          </div>
        </div>
      </div>
    </header>
  );
}
