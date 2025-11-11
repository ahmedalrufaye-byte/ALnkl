import '../styles/globals.css'
import type { AppProps } from 'next/app'
import Layout from '../components/Layout'
import { AuthProvider } from '../utils/auth'

export default function App({ Component, pageProps }: AppProps) {
  return (
    <html lang="ar" dir="rtl">
      <body>
        <AuthProvider>
          <Layout>
            <Component {...pageProps} />
          </Layout>
        </AuthProvider>
      </body>
    </html>
  )
}
