import { TrustedTensorPage } from '@/components/trusted-tensor-page'

const structuredData = {
  '@context': 'https://schema.org',
  '@graph': [
    {
      '@type': 'Organization',
      name: 'TrustedTensor.com',
      url: 'https://trustedtensor.com/',
      email: 'abdelali.domains@gmail.com',
      description: 'Premium AI domain for sale.',
    },
    {
      '@type': 'WebSite',
      name: 'TrustedTensor.com',
      url: 'https://trustedtensor.com/',
      description: 'A premium domain for trusted artificial intelligence and machine learning brands.',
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

