import React from 'react';
import { CustomerLayout } from '../../../layouts/CustomerLayout';
import { HeroSection } from './HeroSection';
import { FeaturedTours } from './FeaturedTours';
import { CTASection } from './CTASection';

export const CustomerHomePage: React.FC = () => {
  return (
    <CustomerLayout>
      <HeroSection />
      <FeaturedTours />
      <CTASection />
    </CustomerLayout>
  );
};

export default CustomerHomePage;
