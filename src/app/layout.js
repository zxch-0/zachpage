import "./globals.css";
import { getContent } from "@/src/lib/db";
import { fontHref, isLightTheme, themeCssVars } from "@/src/lib/theme";

export async function generateMetadata() {
  const { seo } = await getContent();
  return {
    title: seo.title,
    description: seo.description,
    openGraph: { title: seo.title, description: seo.description, type: "website" },
    twitter: { card: "summary_large_image", title: seo.title, description: seo.description },
    robots: { index: true, follow: true },
  };
}

export const viewport = {
  themeColor: "#07070D",
  width: "device-width",
  initialScale: 1,
};

export default async function RootLayout({ children }) {
  const { theme } = await getContent();
  const vars = themeCssVars(theme);

  return (
    <html lang="fr" suppressHydrationWarning>
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link rel="stylesheet" href={fontHref(theme)} />
        <style
          // Variables du thème injectées au premier rendu (zéro flash)
          dangerouslySetInnerHTML={{
            __html: `:root{${Object.entries(vars)
              .map(([k, v]) => `${k}:${v}`)
              .join(";")}}`,
          }}
        />
      </head>
      <body
        style={vars}
        data-cursor-mode={theme.cursor}
        data-surface={isLightTheme(theme) ? "light" : "dark"}
      >
        {children}
      </body>
    </html>
  );
}
