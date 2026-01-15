import React from 'react';
import { CustomerLayout } from '../../../layouts/CustomerLayout';
import { HeroSection } from './HeroSection';
import { ContactForm } from './ContactForm';
import { ContactInfo } from './ContactInfo';
import { MapSection } from './MapSection';

export const ContactPage: React.FC = () => {
    return (
        <CustomerLayout>
            <HeroSection />
            <div className="layout-container flex justify-center py-10 px-4 md:px-10">
                <div className="layout-content-container flex flex-col lg:flex-row gap-12 w-full max-w-[1200px]">
                    <ContactForm />
                    <div className="flex flex-col w-full lg:w-[400px] gap-8">
                        <ContactInfo />
                    </div>
                </div>
            </div>
            <MapSection />
        </CustomerLayout>
    );
};

export default ContactPage;
