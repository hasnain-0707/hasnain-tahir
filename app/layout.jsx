import '../src/index.css';

export const metadata = {
  title: 'Developer Portfolio',
  description: 'A personal portfolio for a full-stack developer.',
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
