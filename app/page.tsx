import React from "react";
import SchemaMarkup from "@/components/seo/SchemaMarkup";
import HeroSection from "@/components/sections/HeroSection";
import TrustBar from "@/components/sections/TrustBar";
import ServicesGrid from "@/components/sections/ServicesGrid";
import WhyChooseUs from "@/components/sections/WhyChooseUs";
import BeforeAfterSection from "@/components/sections/BeforeAfterSection";
import FinancingSection from "@/components/sections/FinancingSection";
import MaintenanceSection from "@/components/sections/MaintenanceSection";
import ServiceAreas from "@/components/sections/ServiceAreas";
import Testimonials from "@/components/sections/Testimonials";
import EmergencyBanner from "@/components/sections/EmergencyBanner";
import FAQSection from "@/components/sections/FAQSection";
import FinalCTA from "@/components/sections/FinalCTA";

export default function Home() {
  return (
    <>
      {/* Inject Structured Local HVAC Business Schema */}
      <SchemaMarkup type="HVACBusiness" />

      {/* 1. Hero Section */}
      <HeroSection />

      {/* 2. Trust Bar Metrics */}
      <TrustBar />

      {/* 3. Services Grid */}
      <ServicesGrid />

      {/* 4. Why Choose Luquire */}
      <WhyChooseUs />

      {/* 5. Before / After HVAC Slider Showcase */}
      <BeforeAfterSection />

      {/* 6. Financing Options */}
      <FinancingSection />

      {/* 7. Preventive Maintenance Agreements */}
      <MaintenanceSection />

      {/* 8. Service Areas & Locations Coverage */}
      <ServiceAreas />

      {/* 9. Client Testimonial Carousel */}
      <Testimonials />

      {/* 10. 24/7 Emergency Dispatch Banner */}
      <EmergencyBanner />

      {/* 11. Help Center FAQ Accordions */}
      <FAQSection />

      {/* 12. Final Closing CTA Conversion */}
      <FinalCTA />
    </>
  );
}
