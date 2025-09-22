import Link from "next/link";
import { VroomVroomLogo } from "@/components/icons";
import { Button } from "@/components/ui/button";
import { UserNav } from "@/components/user-nav";
import { NotificationPopover } from "./notification-popover";

export function AppHeader() {
  // In a real app, this would come from an auth context
  const isLoggedIn = true;

  return (
    <header className="sticky top-0 z-50 w-full border-b border-border/40 bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
      <div className="container flex h-14 max-w-screen-2xl items-center">
        <div className="mr-4 hidden md:flex">
          <Link href="/" className="mr-6 flex items-center space-x-2">
            <VroomVroomLogo className="h-6 w-6 text-primary" />
            <span className="hidden font-bold sm:inline-block font-headline">
              VroomVroom
            </span>
          </Link>
          <nav className="flex items-center gap-6 text-sm">
            <Link
              href="/"
              className="transition-colors hover:text-foreground/80 text-foreground/60"
            >
              Find a Ride
            </Link>
            <Link
              href="/post-ride"
              className="transition-colors hover:text-foreground/80 text-foreground/60"
            >
              Post a Ride
            </Link>
          </nav>
        </div>

        <div className="flex flex-1 items-center justify-between space-x-2 md:justify-end">
          <div className="w-full flex-1 md:w-auto md:flex-none">
            {/* Mobile nav could go here */}
          </div>
          <nav className="flex items-center">
            <NotificationPopover />

            {isLoggedIn ? (
              <UserNav />
            ) : (
              <div className="flex items-center gap-2">
                <Button variant="ghost" asChild>
                  <Link href="/login">Log In</Link>
                </Button>
                <Button asChild>
                  <Link href="/register">Register</Link>
                </Button>
              </div>
            )}
          </nav>
        </div>
      </div>
    </header>
  );
}
