export const metadata = {
  title: "Agentic App",
  description: "Deployed by AI"
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body style={{
        margin: 0,
        fontFamily: 'ui-sans-serif, system-ui, -apple-system, Segoe UI, Roboto, Ubuntu, Cantarell, Noto Sans, Helvetica Neue, Arial, "Apple Color Emoji", "Segoe UI Emoji"',
        color: '#0f172a',
        background: 'linear-gradient(180deg,#ffffff,#f8fafc) min(100vh,100%)'
      }}>
        {children}
      </body>
    </html>
  );
}
