"use client";

import { useState } from "react";
import { MARKETS_CONFIG, PROJECT_CONFIG } from "@/data/project";
import type { LeadActionType } from "@/types/lead";
import type { MarketCode, UnitCategory, UnitItem } from "@/types/project";
import { scrollToSection } from "@/lib/utils";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { MobileCTA } from "@/components/layout/MobileCTA";
import { HeroSection } from "@/components/sections/HeroSection";
import { ProjectIntro } from "@/components/sections/ProjectIntro";
import { ProjectStats } from "@/components/sections/ProjectStats";
import { UnitTypes } from "@/components/sections/UnitTypes";
import { PaymentPlans } from "@/components/sections/PaymentPlans";
import { ProjectGallery } from "@/components/sections/ProjectGallery";
import { Amenities } from "@/components/sections/Amenities";
import { LocationSection } from "@/components/sections/LocationSection";
import { TrustSection } from "@/components/sections/TrustSection";
import { VirtualTour } from "@/components/sections/VirtualTour";
import { FAQSection } from "@/components/sections/FAQSection";
import { LeadForm } from "@/components/sections/LeadForm";
import { FinalCTA } from "@/components/sections/FinalCTA";

export default function HomePage() {
  const [activeMarket, setActiveMarket] = useState<MarketCode>(
    PROJECT_CONFIG.defaultMarket
  );
  const [selectedAction, setSelectedAction] =
    useState<LeadActionType>("brochure");
  const [selectedUnit, setSelectedUnit] = useState<
    Exclude<UnitCategory, "all"> | "undecided"
  >("apartment");

  const activeCurrency = MARKETS_CONFIG[activeMarket].currency;

  const navigateToLeadForm = (
    action: LeadActionType,
    unit?: Exclude<UnitCategory, "all"> | "undecided"
  ) => {
    setSelectedAction(action);
    if (unit) {
      setSelectedUnit(unit);
    }
    scrollToSection("lead-form");
  };

  const handleInquireUnit = (unit: UnitItem) => {
    navigateToLeadForm("pricing", unit.category);
  };

  return (
    <div className="flex min-h-screen flex-col bg-ivory-100">
      <Header onBookClick={() => navigateToLeadForm("viewing")} />

      <main className="flex-1">
        <HeroSection
          onRequestBrochure={() => navigateToLeadForm("brochure")}
        />

        <ProjectIntro />

        <ProjectStats />

        <UnitTypes
          currency={activeCurrency}
          onInquireUnit={handleInquireUnit}
        />

        <PaymentPlans
          currency={activeCurrency}
          onSelectPlan={() => navigateToLeadForm("pricing")}
        />

        <ProjectGallery />

        <Amenities />

        <LocationSection />

        <TrustSection />

        <VirtualTour
          onRequestViewing={() => navigateToLeadForm("viewing")}
        />

        <FAQSection />

        <LeadForm
          activeMarket={activeMarket}
          onMarketChange={setActiveMarket}
          selectedAction={selectedAction}
          onActionChange={setSelectedAction}
          selectedUnit={selectedUnit}
          onUnitChange={setSelectedUnit}
        />

        <FinalCTA
          onStartJourney={() => navigateToLeadForm("advisor")}
          onRequestBrochure={() => navigateToLeadForm("brochure")}
        />
      </main>

      <Footer />

      <MobileCTA onSelectAction={(action) => navigateToLeadForm(action)} />
    </div>
  );
}