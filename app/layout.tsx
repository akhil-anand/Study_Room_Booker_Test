import "@fontsource-variable/dm-sans";
import "./globals.css";

export const metadata = { title: "Study Room Booker", description: "Find and reserve a study room." };

export default function Layout({ children }: { children: React.ReactNode }) {
  return <html lang="en"><body>{children}</body></html>;
}
