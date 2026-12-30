import Link from "next/link";
import { Button } from "@/components/ui/button";

export default function NotFound() {
  return (
    <main id="main" className="wrap grid min-h-svh content-center gap-6">
      <h1 className="title">No route to this page</h1>
      <p className="max-w-[46ch] text-lg text-muted-foreground">
        The address may have changed, or the link was mistyped.
      </p>
      <div>
        <Button asChild>
          <Link href="/">Go to the homepage</Link>
        </Button>
      </div>
    </main>
  );
}
