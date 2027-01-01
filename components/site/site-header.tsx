'use client'

import Link from 'next/link'
import { useState } from 'react'
import { ArrowUpRight, Menu } from 'lucide-react'
import {
  NavigationMenu,
  NavigationMenuContent,
  NavigationMenuItem,
  NavigationMenuLink,
  NavigationMenuList,
  NavigationMenuTrigger,
  navigationMenuTriggerStyle,
} from '@/components/ui/navigation-menu'
import { Sheet, SheetContent, SheetTitle, SheetTrigger } from '@/components/ui/sheet'
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from '@/components/ui/accordion'
import { Logo } from './logo'
import { navigation } from '@/lib/site'
import { cn } from '@/lib/utils'

export function SiteHeader() {
  const [open, setOpen] = useState(false)

  return (
    <header className="sticky top-0 z-40 border-b border-border bg-background/95 backdrop-blur supports-backdrop-filter:bg-background/85">
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between gap-6 px-4 md:h-20 md:px-6">
        <Logo className="h-10 md:h-12" priority />

        <NavigationMenu className="hidden xl:flex" align="center">
          <NavigationMenuList>
            {navigation.map((group) =>
              group.items ? (
                <NavigationMenuItem key={group.label}>
                  <NavigationMenuTrigger className="bg-transparent text-[0.82rem] font-medium text-foreground">
                    {group.label}
                  </NavigationMenuTrigger>
                  <NavigationMenuContent>
                    <ul className="grid w-[22rem] gap-0.5 p-2">
                      {group.items.map((item) => (
                        <li key={item.href}>
                          <NavigationMenuLink
                            render={<Link href={item.href} />}
                            className="flex flex-col items-start gap-0.5 rounded-md px-3 py-2.5"
                          >
                            <span className="text-sm font-semibold text-foreground">{item.label}</span>
                            <span className="text-xs leading-relaxed text-muted-foreground">{item.description}</span>
                          </NavigationMenuLink>
                        </li>
                      ))}
                    </ul>
                  </NavigationMenuContent>
                </NavigationMenuItem>
              ) : (
                <NavigationMenuItem key={group.label}>
                  <NavigationMenuLink
                    render={<Link href={group.href!} />}
                    className={cn(navigationMenuTriggerStyle(), 'bg-transparent text-[0.82rem] font-medium text-foreground')}
                  >
                    {group.label}
                  </NavigationMenuLink>
                </NavigationMenuItem>
              ),
            )}
          </NavigationMenuList>
        </NavigationMenu>

        <div className="flex items-center gap-2">
          <Link
            href="/register"
            className="hidden h-10 items-center gap-1.5 rounded-md bg-summit px-4 text-sm font-semibold text-summit-foreground transition-colors hover:bg-cobalt focus-visible:ring-3 focus-visible:ring-ring/50 focus-visible:outline-none sm:inline-flex"
          >
            Register · 2027
            <ArrowUpRight className="size-4" aria-hidden="true" />
          </Link>

          <Sheet open={open} onOpenChange={setOpen}>
            <SheetTrigger
              className="inline-flex size-10 items-center justify-center rounded-md border border-border text-foreground xl:hidden"
              aria-label="Open menu"
            >
              <Menu className="size-5" aria-hidden="true" />
            </SheetTrigger>
            <SheetContent side="right" className="w-full overflow-y-auto sm:max-w-md">
              <SheetTitle className="sr-only">Site navigation</SheetTitle>
              <div className="flex h-16 items-center border-b border-border px-4">
                <Logo className="h-9" />
              </div>
              <nav aria-label="Mobile" className="flex flex-col px-4">
                <Link
                  href="/"
                  onClick={() => setOpen(false)}
                  className="border-b border-border py-4 text-base font-semibold"
                >
                  Home
                </Link>
                <Accordion>
                  {navigation
                    .filter((g) => g.items)
                    .map((group) => (
                      <AccordionItem key={group.label} value={group.label} className="border-b border-border">
                        <AccordionTrigger className="py-4 text-base font-semibold hover:no-underline">
                          {group.label}
                        </AccordionTrigger>
                        <AccordionContent>
                          <ul className="flex flex-col gap-1 pb-3">
                            {group.items!.map((item) => (
                              <li key={item.href}>
                                <Link
                                  href={item.href}
                                  onClick={() => setOpen(false)}
                                  className="block rounded-md px-3 py-2 text-sm text-muted-foreground hover:bg-muted hover:text-foreground"
                                >
                                  {item.label}
                                </Link>
                              </li>
                            ))}
                          </ul>
                        </AccordionContent>
                      </AccordionItem>
                    ))}
                </Accordion>
              </nav>
              <div className="mt-auto p-4">
                <Link
                  href="/register"
                  onClick={() => setOpen(false)}
                  className="flex h-12 items-center justify-center rounded-md bg-highlight text-base font-bold text-highlight-foreground"
                >
                  Register · 2027
                </Link>
              </div>
            </SheetContent>
          </Sheet>
        </div>
      </div>
    </header>
  )
}
