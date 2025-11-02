export const metadata = {
  title: "Appscrip Product Listing Page",
  description: "Responsive product listing page built using Next.js and Tailwind CSS",
  keywords: ["E-commerce", "Appscrip", "Next.js", "Product Listing"],
  openGraph: {
    title: "Appscrip Product Listing Page",
    description: "A modern and responsive product page",
    images: ["/banner.jpg"],
  },
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <head>
        <meta name="robots" content="index, follow" />
        <meta
          name="schema.org"
          content='{
            "@context": "https://schema.org",
            "@type": "WebPage",
            "name": "Appscrip Product Listing Page",
            "description": "Responsive product listing page built using Next.js"
          }'
        />
      </head>
      <body className="bg-gray-50 text-gray-900">{children}</body>
    </html>
  );
}
