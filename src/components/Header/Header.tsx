"use client";

import {
  NavigationMenu,
  NavigationMenuContent,
  NavigationMenuItem,
  NavigationMenuLink,
  NavigationMenuList,
  NavigationMenuTrigger,
  navigationMenuTriggerStyle,
} from "@/components/ui/navigation-menu";
import Link from "next/link";
import { TypographyH3, TypographyMuted } from "@/components/ui/typography";

const components: { title: string; href: string; description?: string }[] = [
  {
    title: "Topwear",
    href: "/shop/topwear",
    description: "Casual and printed tops",
  },
  {
    title: "Bottomwear",
    href: "/shop/bottomwear",
    description: "Stylish bottoms",
  },
  {
    title: "Accessories",
    href: "/shop/accessories",
    description: "Hats, socks, and more",
  },
];
export function Header() {
  return (
    <header className="w-full">
      <div className="container mx-auto px-4">
        <NavigationMenu className="width-100%">
          <div className="flex items-center justify-between py-4 p-2">
            <Link href="/">
              <TypographyH3 className="m-0">My Store</TypographyH3>
            </Link>

            <NavigationMenuList className="flex items-center gap-2">
              <NavigationMenuItem>
                <NavigationMenuTrigger className={navigationMenuTriggerStyle()}>
                  Shop
                </NavigationMenuTrigger>
                <NavigationMenuContent>
                  <ul className="grid gap-2 md:w-[300px] lg:w-[400px] lg:grid-cols-1">
                    {components.map((c) => (
                      <li key={c.href}>
                        <NavigationMenuLink asChild>
                          <Link
                            href={c.href}
                            className="block rounded-md p-3 hover:bg-muted/50"
                          >
                            <div className="text-sm font-medium">{c.title}</div>
                            {c.description && (
                              <TypographyMuted className="m-0">
                                {c.description}
                              </TypographyMuted>
                            )}
                          </Link>
                        </NavigationMenuLink>
                      </li>
                    ))}
                  </ul>
                </NavigationMenuContent>
              </NavigationMenuItem>

              <NavigationMenuItem>
                <NavigationMenuLink
                  asChild
                  className={navigationMenuTriggerStyle()}
                >
                  <Link href="/about">About</Link>
                </NavigationMenuLink>
              </NavigationMenuItem>

              <NavigationMenuItem>
                <NavigationMenuLink
                  asChild
                  className={navigationMenuTriggerStyle()}
                >
                  <Link href="/contact">Contact</Link>
                </NavigationMenuLink>
              </NavigationMenuItem>

              <NavigationMenuItem>
                <NavigationMenuLink
                  asChild
                  className={navigationMenuTriggerStyle()}
                >
                  <Link href="/cart">Cart</Link>
                </NavigationMenuLink>
              </NavigationMenuItem>
            </NavigationMenuList>
          </div>
        </NavigationMenu>
      </div>
    </header>
  );
}
