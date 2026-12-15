import { TrustedTensorPage } from '@/components/trusted-tensor-page'

const structuredData = {
  '@context': 'https://schema.org',
  '@graph': [
    {
      '@type': 'Organization',
      '@id': 'https://trustedtensor.com/#organization',
      name: 'TrustedTensor.com',
      url: 'https://trustedtensor.com/',
      email: 'abdelali.domains@gmail.com',
      description: 'A premium .com domain offered for acquisition, subject to availability and confirmation by the owner.',
    },
    {
      '@type': 'WebSite',
      '@id': 'https://trustedtensor.com/#website',
      name: 'TrustedTensor.com',
      url: 'https://trustedtensor.com/',
      inLanguage: 'en',
      publisher: { '@id': 'https://trustedtensor.com/#organization' },
    },
    {
      '@type': 'WebPage',
      '@id': 'https://trustedtensor.com/#webpage',
      name: 'TrustedTensor.com for Sale | Premium AI Domain',
      url: 'https://trustedtensor.com/',
      description: 'A premium .com domain offered for acquisition for artificial intelligence, machine learning, and trusted technology branding.',
      inLanguage: 'en',
      isPartOf: { '@id': 'https://trustedtensor.com/#website' },
      about: ['artificial intelligence', 'machine learning', 'trusted technology branding'],
    },
  ],
}

export default function Page() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData) }} />
      <TrustedTensorPage />
    </>
  )
}
