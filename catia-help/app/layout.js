import '../styles/globals.css';

export const metadata = {
  title: 'CATIA/NX — Base de soluciones',
  description: 'Encuentra cómo resolver el error o duda que tengas en CATIA V5 o NX.'
};

export default function RootLayout({ children }) {
  return (
    <html lang="es">
      <body>{children}</body>
    </html>
  );
}
