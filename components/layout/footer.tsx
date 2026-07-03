import { Logo } from "./logo";
import { Container } from "@/components/ui/container";

const columns = [
  {
    title: "Explore",
    links: ["Discover", "Map & Places", "Playdates", "Events"],
  },
  {
    title: "Community",
    links: ["Groups", "Success Stories", "Lost & Found", "Safety Center"],
  },
  {
    title: "Company",
    links: ["About", "Careers", "Press", "Contact"],
  },
];

export function Footer() {
  return (
    <footer className="border-t border-border bg-surface">
      <Container className="grid gap-10 py-14 sm:grid-cols-2 md:grid-cols-4">
        <div>
          <Logo />
          <p className="mt-4 max-w-xs text-sm text-muted-foreground">
            Find your pet&apos;s best friends and yours too. A joyful home base
            for pet parents, everywhere.
          </p>
        </div>
        {columns.map((col) => (
          <div key={col.title}>
            <h4 className="font-heading text-sm font-semibold text-ink">{col.title}</h4>
            <ul className="mt-4 space-y-2.5">
              {col.links.map((l) => (
                <li key={l}>
                  <a href="#" className="text-sm text-muted-foreground hover:text-primary">
                    {l}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        ))}
      </Container>
      <div className="border-t border-border py-6">
        <Container className="flex flex-col items-center justify-between gap-3 text-xs text-muted-foreground sm:flex-row">
          <p>© {new Date().getFullYear()} PetPal Connect. Made with 🐾 for pet parents.</p>
          <div className="flex gap-5">
            <a href="#" className="hover:text-primary">Privacy</a>
            <a href="#" className="hover:text-primary">Terms</a>
            <a href="#" className="hover:text-primary">Safety</a>
          </div>
        </Container>
      </div>
    </footer>
  );
}
