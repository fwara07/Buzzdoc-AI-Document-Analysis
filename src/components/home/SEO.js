import Head from 'next/head';

const SEO = () => (
  <Head>
    <title>Buzzdoc Analysis</title>
    <meta
      name="description"
      content="Buzzdoc is aiming to be the perfect document analysis tool for your documents to ensure and easy and efficient analysis. Save countless hours with Buzzdoc Analysis."
    ></meta>
    <meta content="https://buzzdoc.io/img/hero1.png" property="og:image"></meta>
    <meta content="https://buzzdoc.io" property="og:url"></meta>
    <meta content="website" property="og:type"></meta>
    <meta content="Buzzdoc Document Analysis" property="og:title"></meta>
    <meta
      content="Buzzdoc is aiming to be the perfect document analysis tool for your documents to ensure and easy and efficient analysis. Save countless hours with Buzzdoc Analysis."
      property="og:description"
    ></meta>

    {/* Favicon */}
    <link
      rel="apple-touch-icon"
      sizes="180x180"
      href="/favicon/apple-touch-icon.png"
    />
    <link
      rel="icon"
      type="image/png"
      sizes="32x32"
      href="/favicon/favicon-32x32.png"
    />
    <link
      rel="icon"
      type="image/png"
      sizes="16x16"
      href="/favicon/favicon-16x16.png"
    />
    <link rel="manifest" href="/favicon/site.webmanifest" />
    <link
      rel="mask-icon"
      href="/favicon/safari-pinned-tab.svg"
      color="#5bbad5"
    />
    <meta name="msapplication-TileColor" content="#2b5797"></meta>
    <meta name="theme-color" content="#ffffff"></meta>

    {/* Google Analytics */}
    {/* <script
      async
      src="https://www.googletagmanager.com/gtag/js?id=<YOUR_GA_ID_HERE>"
    />
    <script
      dangerouslySetInnerHTML={{
        __html: `
              window.dataLayer = window.dataLayer || [];
              function gtag(){dataLayer.push(arguments);}
              gtag('js', new Date());
              gtag('config', '<YOUR_GA_ID_HERE>');
          `,
      }}
    /> */}
  </Head>
);

export default SEO;
