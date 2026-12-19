import TopPosts from '../components/TopPosts';
import { Helmet } from 'react-helmet-async';

function InfoDisplay({ textData, title }) {
  const paragraphs = textData
    .split('\n')
    .map((line) => line.trim())
    .filter(Boolean);

  return (
    <div className="bg-white min-h-screen">
      <Helmet>
        <title>{title} - Rupay Savvy</title>
        <meta name="description" content={textData.substring(0, 160)} />
        <meta property="og:title" content={`${title} - Rupay Savvy`} />
        <meta property="og:description" content={textData.substring(0, 160)} />
        <meta property="og:type" content="article" />
        <meta name="twitter:card" content="summary" />
        <meta name="twitter:title" content={`${title} - Rupay Savvy`} />
        <meta name="twitter:description" content={textData.substring(0, 160)} />
        <link
          rel="canonical"
          href={`https://rupaysavvy.bysaurav.com/${title.toLowerCase().replace(/\s+/g, '-').replace(/&/g, 'and')}`}
        />
      </Helmet>

      <div className="container mx-auto px-6 py-10 max-w-7xl">
        <div className="flex flex-col lg:flex-row gap-10">
          <div className="flex-1 min-w-0">
            <div className="pb-6 mb-8 border-b border-neutral-200/80">
              <span className="inline-block text-xs font-semibold uppercase tracking-wider text-primary-600 mb-2">
                Legal &amp; Info
              </span>
              <h1 className="text-3xl md:text-4xl font-display font-bold text-neutral-900 tracking-tight">
                {title}
              </h1>
            </div>

            <div className="space-y-4 text-neutral-700 leading-relaxed text-[15.5px]">
              {paragraphs.map((para, index) => (
                <p key={index}>{para}</p>
              ))}
            </div>
          </div>

          <div className="lg:w-80 shrink-0">
            <TopPosts />
          </div>
        </div>
      </div>
    </div>
  );
}

export default InfoDisplay;
