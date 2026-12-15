import Script from 'next/script'

const googleAnalyticsId = process.env.NEXT_PUBLIC_GA_MEASUREMENT_ID
const clarityProjectId = process.env.NEXT_PUBLIC_CLARITY_PROJECT_ID

export function AnalyticsIntegrations() {
  return (
    <>
      {googleAnalyticsId ? (
        <>
          <Script
            src={`https://www.googletagmanager.com/gtag/js?id=${encodeURIComponent(googleAnalyticsId)}`}
            strategy="afterInteractive"
          />
          <Script id="google-analytics-init" strategy="afterInteractive">
            {`window.dataLayer = window.dataLayer || []; function gtag(){window.dataLayer.push(arguments);} gtag('js', new Date()); gtag('config', ${JSON.stringify(googleAnalyticsId)}, { anonymize_ip: true });`}
          </Script>
        </>
      ) : null}
      {clarityProjectId ? (
        <Script id="microsoft-clarity-init" strategy="afterInteractive">
          {`(function(c,l,a,r,i,t,y){c[a]=c[a]||function(){(c[a].q=c[a].q||[]).push(arguments)};t=l.createElement(r);t.async=1;t.src="https://www.clarity.ms/tag/"+i;y=l.getElementsByTagName(r)[0];y.parentNode.insertBefore(t,y);})(window,document,"clarity","script",${JSON.stringify(clarityProjectId)});`}
        </Script>
      ) : null}
    </>
  )
}
