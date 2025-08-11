import '../styles/globals.css'
import Head from 'next/head'
import Header from '../components/Header'
import Footer from '../components/Footer'
import AnimatedLayout from '../components/AnimatedLayout'

export default function MyApp({ Component, pageProps }) {
  return (
    <>
      <Head>
        <meta name="viewport" content="width=device-width, initial-scale=1" />
        <meta charSet="utf-8" />
        <title>Royal Enfield — Reimagined</title>
      </Head>
      <Header />
      <main className="max-w-6xl mx-auto p-6">
        <AnimatedLayout>
          <Component {...pageProps} />
        </AnimatedLayout>
      </main>
      <Footer />
    </>
  )
}