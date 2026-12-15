import '../src/index.css';

export const metadata = {
  title: 'Developer Portfolio',
  description: 'A personal portfolio for a full-stack developer.',
};

// Apply the saved (or system) theme before the page paints, so a
// dark-mode visitor never sees a flash of the light theme and the
// hero animations record the right colours from the start.
const themeScript = `(function () {
  try {
    var saved = window.localStorage.getItem('portfolio-theme');
    var dark =
      saved === 'dark' ||
      (saved !== 'light' &&
        window.matchMedia('(prefers-color-scheme: dark)').matches);
    document.documentElement.classList.toggle('dark', dark);
  } catch (error) {}
})();`;

export default function RootLayout({ children }) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body>
        <script dangerouslySetInnerHTML={{ __html: themeScript }} />
        {children}
      </body>
    </html>
  );
}
