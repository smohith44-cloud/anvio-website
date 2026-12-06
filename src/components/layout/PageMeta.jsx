import { Helmet } from 'react-helmet-async';
import { useLocation } from 'react-router-dom';
import { company } from '../../data/company';

export function PageMeta({ title, description, isHome = false }) {
  const { pathname } = useLocation();
  const origin = typeof window !== 'undefined' ? window.location.origin : '';
  const canonicalUrl = origin ? `${origin}${pathname}` : pathname;
  const ogImage = origin ? `${origin}/og-image.png` : '/og-image.png';
  const fullTitle = title.includes(company.name) ? title : `${title} — ${company.name}`;

  const orgSchema = isHome
    ? {
        '@context': 'https://schema.org',
        '@type': 'Organization',
        name: company.name,
        description: company.philosophy,
        slogan: company.tagline,
        logo: ogImage,
      }
    : null;

  return (
    <Helmet>
      <title>{fullTitle}</title>
      <meta name="description" content={description} />
      <link rel="canonical" href={canonicalUrl} />

      <meta property="og:type" content="website" />
      <meta property="og:title" content={fullTitle} />
      <meta property="og:description" content={description} />
      <meta property="og:url" content={canonicalUrl} />
      <meta property="og:image" content={ogImage} />

      <meta name="twitter:card" content="summary_large_image" />
      <meta name="twitter:title" content={fullTitle} />
      <meta name="twitter:description" content={description} />
      <meta name="twitter:image" content={ogImage} />

      {orgSchema && (
        <script type="application/ld+json">{JSON.stringify(orgSchema)}</script>
      )}
    </Helmet>
  );
}
