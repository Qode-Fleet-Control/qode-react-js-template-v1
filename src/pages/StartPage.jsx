import { ArrowRight } from "lucide-react";
import { CenteredLayout } from "@/components/layout/centered-layout";
import { Button } from "@/components/ui/button";
import { Card, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { Link } from "@/lib/router";

// The starting page, deliberately plain: it picks no layout for the product. The first
// UI ticket replaces it with the app's real first screen inside the layout DESIGN.md §1
// says fits this product. (This starter is a static site with no API of its own, so there is
// no API status line here.)
export default function StartPage() {
  return (
    <CenteredLayout wide>
      <Card>
        <CardHeader>
          <CardTitle className="text-xl">Your app is running</CardTitle>
          <CardDescription>
            Replace this page with your first screen. Pick a layout and copy a pattern from{" "}
            <code className="rounded bg-muted px-1 py-0.5">DESIGN.md</code>.
          </CardDescription>
        </CardHeader>
        {import.meta.env.DEV ? (
          <CardFooter>
            <Button asChild variant="outline">
              <Link href="/examples">
                Browse example pages <ArrowRight />
              </Link>
            </Button>
          </CardFooter>
        ) : null}
      </Card>
    </CenteredLayout>
  );
}
