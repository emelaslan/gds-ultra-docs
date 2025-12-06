import Head from 'next/head'
import { Router, useRouter } from 'next/router'
import { MDXProvider } from '@mdx-js/react'

import { Layout } from '@/components/Layout'
import * as mdxComponents from '@/components/mdx'
import { useMobileNavigationStore } from '@/components/MobileNavigation'

import '@/styles/tailwind.css'
import 'focus-visible'

function onRouteChange() {
  useMobileNavigationStore.getState().close()
}

Router.events.on('hashChangeStart', onRouteChange)
Router.events.on('routeChangeComplete', onRouteChange)
Router.events.on('routeChangeError', onRouteChange)

export default function App({ Component, pageProps }) {
  let router = useRouter()

  return (
    <>
      <Head>
        {router.pathname === '/' ? (
          <title>GDS Ultra API Documentation</title>
        ) : (
          <title>{`${pageProps.title} - GDS Ultra API Documentation`}</title>
        )}
        <meta
          name="description"
          content={pageProps.description || "Complete API documentation for GDS Ultra - The modern travel booking platform API"}
        />
        <meta property="og:title" content={router.pathname === '/' ? "GDS Ultra API Documentation" : `${pageProps.title} - GDS Ultra API Documentation`} />
        <meta
          property="og:description"
          content="Build amazing travel applications with the GDS Ultra API"
        />
        <meta property="og:image" content="https://docs.gdsultra.com/og-image.png" />
        <meta property="og:url" content="https://docs.gdsultra.com" />
        <meta name="twitter:card" content="summary_large_image" />
        <meta name="twitter:title" content="GDS Ultra API Documentation" />
        <meta
          name="twitter:description"
          content="Build amazing travel applications with the GDS Ultra API"
        />
        <link rel="icon" href="/favicon.ico" />
      </Head>
      <MDXProvider components={mdxComponents}>
        <Layout {...pageProps}>
          <Component {...pageProps} />
        </Layout>
      </MDXProvider>
    </>
  )
}
