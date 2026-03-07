import React from 'react';
import { useLanguage } from '@/contexts/LanguageContext';
import macadamiaImg from '@/assets/plant-macadamia.jpg';
import mangoImg from '@/assets/plant-mango.jpg';
import teakImg from '@/assets/plant-teak.jpg';

const blogPosts = [
  {
    id: 1,
    title: 'Complete Guide to Macadamia Farming in Karnataka',
    titleKn: 'ಕರ್ನಾಟಕದಲ್ಲಿ ಮೆಕಡೇಮಿಯಾ ಕೃಷಿಗೆ ಸಂಪೂರ್ಣ ಮಾರ್ಗದರ್ಶಿ',
    excerpt: 'Learn how to start a profitable macadamia plantation. From soil preparation to harvesting, everything you need to know.',
    excerptKn: 'ಲಾಭದಾಯಕ ಮೆಕಡೇಮಿಯಾ ತೋಟವನ್ನು ಪ್ರಾರಂಭಿಸುವುದು ಹೇಗೆ ಎಂದು ತಿಳಿಯಿರಿ.',
    image: macadamiaImg,
  },
  {
    id: 2,
    title: 'Best Mango Varieties for Commercial Farming',
    titleKn: 'ವಾಣಿಜ್ಯ ಕೃಷಿಗೆ ಅತ್ಯುತ್ತಮ ಮಾವಿನ ತಳಿಗಳು',
    excerpt: 'Discover the top mango varieties that offer the best yield, disease resistance, and market value for Karnataka farmers.',
    excerptKn: 'ಕರ್ನಾಟಕದ ರೈತರಿಗೆ ಅತ್ಯುತ್ತಮ ಇಳುವರಿ ನೀಡುವ ಮಾವಿನ ತಳಿಗಳನ್ನು ಕಂಡುಹಿಡಿಯಿರಿ.',
    image: mangoImg,
  },
  {
    id: 3,
    title: 'Teak Plantation: A Long-term Investment Guide',
    titleKn: 'ತೇಗದ ತೋಟ: ದೀರ್ಘಕಾಲೀನ ಹೂಡಿಕೆ ಮಾರ್ಗದರ್ಶಿ',
    excerpt: 'Why teak is one of the smartest agricultural investments. Spacing, maintenance, and expected returns over 20 years.',
    excerptKn: 'ತೇಗ ಏಕೆ ಅತ್ಯಂತ ಬುದ್ಧಿವಂತ ಕೃಷಿ ಹೂಡಿಕೆಗಳಲ್ಲಿ ಒಂದು.',
    image: teakImg,
  },
];

const Blog = () => {
  const { lang, t } = useLanguage();

  return (
    <div className="section-padding">
      <div className="container-custom">
        <div className="text-center mb-12">
          <h1 className="text-3xl md:text-4xl font-display mb-3">{t('blog.title')}</h1>
          <p className="text-muted-foreground">{t('blog.subtitle')}</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {blogPosts.map(post => (
            <article key={post.id} className="bg-card rounded-xl border border-border overflow-hidden shadow-sm hover:shadow-md transition-shadow">
              <img src={post.image} alt={post.title} className="w-full aspect-video object-cover" loading="lazy" />
              <div className="p-6">
                <h3 className="font-display text-xl mb-2">{lang === 'kn' ? post.titleKn : post.title}</h3>
                <p className="text-sm text-muted-foreground leading-relaxed mb-4">{lang === 'kn' ? post.excerptKn : post.excerpt}</p>
                <button className="text-primary text-sm font-semibold hover:underline">{t('blog.readMore')} →</button>
              </div>
            </article>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Blog;
