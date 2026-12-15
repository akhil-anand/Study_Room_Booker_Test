import "@fontsource-variable/dm-sans";
import "./globals.css";
import { Toaster } from "sonner";

export const metadata = { title: "Study Room Booker", description: "Find and reserve a study room." };

export default function Layout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>
        {children}
        <Toaster position="top-center" richColors closeButton />
      </body>
    </html>
  );
}
