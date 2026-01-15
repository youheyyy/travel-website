import React from 'react';
import { CustomerLayout } from '../../../layouts/CustomerLayout';
import { HeroSection } from './HeroSection';
import { AboutSection } from './AboutSection';
import { StatsSection } from './StatsSection';
import { TeamSection } from './TeamSection';
import { TestimonialsSection } from './TestimonialsSection';
import { NewsletterSection } from './NewsletterSection';

export const AboutPage: React.FC = () => {
    return (
        <CustomerLayout>
            <HeroSection />
            <AboutSection />
            <StatsSection />
            <TeamSection />
            <TestimonialsSection />
            <NewsletterSection />
        </CustomerLayout>
    );
};

export default AboutPage;
