import React from 'react';
import { HeroSection } from '../components/HeroSection';
import { FeaturedProducts } from '../components/FeaturedProducts';
import { OurCraftSection } from '../components/OurCraftSection';
import { CategoryShowcase } from '../components/CategoryShowcase';
import { EditorialGallery } from '../components/EditorialGallery';
import { TestimonialsSection } from '../components/TestimonialsSection';
import { VisitBakerySection } from '../components/VisitBakerySection';
import { NewsletterSection } from '../components/NewsletterSection';
import { ProductCategory } from '../types/bakery';

interface HomePageProps {
  onNavigate: (page: 'home' | 'menu' | 'story' | 'contact') => void;
  onSelectCategory: (category: ProductCategory) => void;
}

export const HomePage: React.FC<HomePageProps> = ({ onNavigate, onSelectCategory }) => {
  return (
    <main>
      <HeroSection
        onExploreMenu={() => onNavigate('menu')}
        onExploreStory={() => onNavigate('story')}
      />

      <FeaturedProducts
        onViewAllMenu={() => onNavigate('menu')}
      />

      <OurCraftSection
        onReadFullStory={() => onNavigate('story')}
      />

      <CategoryShowcase
        onOpenShopCategory={(cat) => {
          onSelectCategory(cat);
          onNavigate('menu');
        }}
      />

      <EditorialGallery />

      <TestimonialsSection />

      <VisitBakerySection />

      <NewsletterSection />
    </main>
  );
};
