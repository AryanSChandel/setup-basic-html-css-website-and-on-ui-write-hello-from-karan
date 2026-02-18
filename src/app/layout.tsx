import './globals.css';

export const metadata = {
  title: 'WELCOME 2 MY WEBPAGE!!!! BEST SITE EVER!!!!',
  openGraph: { title: 'CLICK HERE FREE IPAD!!!', description: 'You are the 1000000th visitor!!!' },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" style={{ background: '#FF00FF' }}>
      <head>
        <meta httpEquiv="refresh" content="120" />
        <meta name="author" content="CoolDude2000xX" />
        <link href="https://fonts.googleapis.com/css2?family=Creepster&family=Permanent+Marker&display=swap" rel="stylesheet" />
      </head>
      <body>
        <table width="100%" border={5} cellPadding={0} cellSpacing={10} style={{borderColor:'red',background:'lime'}}>
          <tbody><tr><td>
            <table border={3} style={{background:'blue'}}>
              <tbody><tr><td style={{background:'yellow'}}>{children}</td></tr></tbody>
            </table>
          </td></tr></tbody>
        </table>
      </body>
    </html>
  );
}
