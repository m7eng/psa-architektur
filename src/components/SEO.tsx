import { Helmet } from "react-helmet-async";

interface SEOProps {
    title: string;
    description: string;
    canonical?: string;
}

function SEO({ title, description, canonical }: SEOProps) {
    const base = "https://psa-architektur.com";
    const fullTitle = `${title} | PSA Architektur`;
    const url = canonical ? `${base}${canonical}` : base;

    return (
        <Helmet>
            <title>{fullTitle}</title>
            <meta name="description" content={description} />
            <link rel="canonical" href={url} />
            <meta property="og:title" content={fullTitle} />
            <meta property="og:description" content={description} />
            <meta property="og:url" content={url} />
        </Helmet>
    );
}

export default SEO;
