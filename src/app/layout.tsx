import { JetBrains_Mono } from "next/font/google";
import {
  NavbarLink,
  NavbarLinks,
  NavbarLogo,
  NavbarLogoPrompt,
  NavbarLogoText,
  NavbarRoot,
} from "@/components/ui/navbar";
import { TRPCProvider } from "@/trpc/provider";
import "./globals.css";

const jetbrainsMono = JetBrains_Mono({
  subsets: ["latin"],
  variable: "--font-mono",
});

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className={`${jetbrainsMono.variable} bg-page`}>
        <TRPCProvider>
          <NavbarRoot variant="dark">
            <NavbarLogo>
              <NavbarLogoPrompt>&gt;</NavbarLogoPrompt>
              <NavbarLogoText>devroast</NavbarLogoText>
            </NavbarLogo>
            <div style={{ flex: 1 }} />
            <NavbarLinks>
              <NavbarLink href="/leaderboard">leaderboard</NavbarLink>
            </NavbarLinks>
          </NavbarRoot>
          {children}
        </TRPCProvider>
      </body>
    </html>
  );
}
