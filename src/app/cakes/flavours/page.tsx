"use client";

export const dynamic = "force-dynamic";

import Link from "next/link";
import { Button } from "@/components/ui/button";
import { ArrowRight } from "lucide-react";

const classicFlavours = [
  { name: "Almond", description: "Almond sponge layered with almond cream" },
  {
    name: "Black Forest",
    description:
      "Chocolate sponge layered with cherry filling and vanilla frosting",
  },
  {
    name: "Chocolate Fudge",
    description:
      "Chocolate cake sponge layered with chocolate frosting and fudge sauce",
  },
  {
    name: "Chocolate Raspberry",
    description: "Chocolate sponge layered with raspberry puree frosting",
  },
  {
    name: "Funfetti",
    description:
      "Vanilla sprinkles sponge layered with vanilla frosting & more sprinkles",
  },
  { name: "Mango", description: "Vanilla sponge layered with mango cream" },
  {
    name: "Marble",
    description: "Marble sponge layered with vanilla frosting & chocolate crunch",
  },
  {
    name: "Oreo",
    description: "Vanilla sponge layered with vanilla cream and crushed oreos",
  },
  {
    name: "Pineapple",
    description: "Vanilla sponge layered with pineapple cream",
  },
  {
    name: "Raspberry",
    description: "Vanilla sponge layered with raspberry cream",
  },
  {
    name: "Red Velvet",
    description: "Classic red velvet sponge layered with cream cheese frosting",
  },
  {
    name: "Rooh Afza",
    description:
      "Rooh afza sponge soaked in syrup and layered with rooh afza frosting",
  },
  { name: "Vanilla", description: "Vanilla sponge layered with vanilla frosting" },
];

const deluxeFlavours = [
  {
    name: "Biscoff",
    description:
      "Biscoff sponge layered with Biscoff frosting & crushed Biscoff cookie pieces",
  },
  {
    name: "Butterscotch",
    description:
      "Vanilla sponge layered with butterscotch frosting & butterscotch toffee bits",
  },
  {
    name: "Chocolate Mocha",
    description:
      "Chocolate sponge soaked in espresso layered with mocha frosting & chocolate crunch",
  },
  {
    name: "Dubai Kunafa",
    description:
      "Chocolate sponge layered with crunchy pistachio kunafa and fudge frosting",
  },
  {
    name: "Ferrero Rocher",
    description:
      "Chocolate cake sponge layered with Nutella, chocolate frosting & roasted hazelnuts",
  },
  {
    name: "Fruitilicious",
    description:
      "Vanilla sponge layered with fresh strawberry fruit, pineapple filling & mango puree",
  },
  {
    name: "Gulab Jamun",
    description:
      "Cardamon sponge soaked in gulab jamun syrup layered with vanilla frosting and gulab jamun pieces",
  },
  {
    name: "Pistachio",
    description:
      "Pistachio cake sponge layered with pistachio frosting & crushed pistachios",
  },
  {
    name: "Rasmalai",
    description:
      "Cardamon sponge soaked in Rasmalai milk layered with cardamon frosting & crushed pistachios",
  },
  {
    name: "Strawberry Shortcake",
    description:
      "Vanilla sponge layered with vanilla frosting & fresh strawberry fruit",
  },
  {
    name: "Triple Threat",
    description:
      "Chocolate cake sponge layered with chocolate frosting, fudge drizzle & chocolate crunch",
  },
];

export default function FlavoursPage() {
  return (
    <div className="flex flex-col">
      {/* Hero Section */}
      <section className="relative py-12 bg-cream">
        <div className="container mx-auto px-4">
          <div className="max-w-3xl mx-auto text-center">
            <p className="text-brown-light italic">
              (Vegan options available for most flavours)
            </p>
          </div>
        </div>
      </section>

      {/* Flavours Section */}
      <section className="py-12 bg-[#f5f0eb]">
        <div className="container mx-auto px-4">
          <div className="max-w-5xl mx-auto grid md:grid-cols-2 gap-8">
            {/* Classic Flavours */}
            <div className="bg-[#f0e6dc] rounded-lg p-8 shadow-sm">
              <h2 className="text-2xl md:text-3xl font-serif text-center text-brown mb-8 tracking-wide">
                CLASSIC FLAVOURS
              </h2>
              <div className="space-y-6">
                {classicFlavours.map((flavour) => (
                  <div key={flavour.name}>
                    <h3 className="font-semibold text-brown">{flavour.name}</h3>
                    <p className="text-sm text-brown-light">{flavour.description}</p>
                  </div>
                ))}
              </div>
            </div>

            {/* Deluxe Flavours */}
            <div className="bg-[#f0e6dc] rounded-lg p-8 shadow-sm border-2 border-[#d4c4b5]">
              <h2 className="text-2xl md:text-3xl font-serif text-center text-brown mb-8 tracking-wide">
                DELUXE FLAVOURS
              </h2>
              <div className="space-y-6">
                {deluxeFlavours.map((flavour) => (
                  <div key={flavour.name}>
                    <h3 className="font-semibold text-brown">{flavour.name}</h3>
                    <p className="text-sm text-brown-light">{flavour.description}</p>
                  </div>
                ))}
              </div>
              <p className="text-sm text-brown-light italic mt-8">
                *Deluxe flavours are an additional charge*
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Custom Flavours CTA */}
      <section className="py-16 bg-cream">
        <div className="container mx-auto px-4">
          <div className="max-w-2xl mx-auto text-center">
            <h2 className="text-2xl md:text-3xl font-serif text-brown mb-4">
              Don&apos;t See Your Favourite?
            </h2>
            <p className="text-brown-light mb-8">
              We love creating custom flavour combinations! If you have a
              specific flavour in mind or want to create something unique,
              let&apos;s talk about your vision.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button asChild className="bg-rose hover:bg-rose-dark text-white">
                <Link href="/contact">
                  Request Custom Flavour
                  <ArrowRight className="ml-2 h-4 w-4" />
                </Link>
              </Button>
              <Button
                asChild
                variant="outline"
                className="border-rose text-rose hover:bg-rose hover:text-white"
              >
                <Link href="/cakes/pricing">View Pricing</Link>
              </Button>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
