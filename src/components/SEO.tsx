import { Helmet } from 'react-helmet-async';
import { siteConfig } from '../config';

interface SEOProps {
  title?: string;
  description?: string;
  image?: string;
  url?: string;
}

export default function SEO({ 
  title, 
  description, 
  image, 
  url = typeof window !== 'undefined' ? window.location.href : ''
}: SEOProps) {
  const pageTitle = title ? `${title} | ${siteConfig.name}` : `${siteConfig.name} | Creative Direction & Photography`;
  const pageDescription = description || 'Um portfólio digital cinematográfico, imersivo e de alto padrão para diretores criativos e fotógrafos.';
  // Fallback to a placeholder or a default image from site config
  const pageImage = image || 'https://images.unsplash.com/photo-1542038784456-1ea8e935640e?q=80&w=2070&auto=format&fit=crop';

  return (
    <Helmet>
      {/* Standard metadata */}
      <title>{pageTitle}</title>
      <meta name="description" content={pageDescription} />

      {/* Open Graph / Facebook */}
      <meta property="og:type" content="website" />
      <meta property="og:url" content={url} />
      <meta property="og:title" content={pageTitle} />
      <meta property="og:description" content={pageDescription} />
      <meta property="og:image" content={pageImage} />

      {/* Twitter */}
      <meta property="twitter:card" content="summary_large_image" />
      <meta property="twitter:url" content={url} />
      <meta property="twitter:title" content={pageTitle} />
      <meta property="twitter:description" content={pageDescription} />
      <meta property="twitter:image" content={pageImage} />
    </Helmet>
  );
}
