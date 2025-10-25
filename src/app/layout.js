import "./styles/style.css";
import Shell from "../components/Shell";
import Script from 'next/script'
import "@/assets/vendor/bootstrap/css/bootstrap.min.css";
// ✅ Import Google Fonts via next/font/google




export const metadata = {
  title: "Baba Bharathhari Ji Gaushala",
  description: "Official website of Baba Bharathhari Nath Ji Gaushala",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body
        className={` bg-[#F5EFE4] text-[#3B2B20]`}
        style={{
          fontFamily: "var(--font-poppins)",
        }}
      >
        <Shell>{children}</Shell>
        {/* Load Bootstrap JS bundle for data-bs behavior (Carousel, Collapse, etc.) */}
        <Script src="https://cdn.jsdelivr.net/npm/bootstrap@5.3.0/dist/js/bootstrap.bundle.min.js" strategy="afterInteractive" />
      </body>
    </html>
  );
}
