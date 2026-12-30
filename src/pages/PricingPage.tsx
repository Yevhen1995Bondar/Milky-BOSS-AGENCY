import React from 'react';
import { useNavigate } from 'react-router-dom';
import { Breadcrumb } from '../components/Breadcrumb';
import { PricingSection } from '../components/PricingSection';
import { useLanguage } from '../context/LanguageContext';
import { getRouteMeta } from '../seo/routesMeta';

export const PricingPage: React.FC = () => {
  const { language } = useLanguage();
  const navigate = useNavigate();
  const routeMeta = getRouteMeta('/tarife/');

  const handleSelectPlan = (
    planName: string,
    estimateDetails?: string,
    suggestedBudget?: string,
    addons?: string[],
    total?: number
  ) => {
    const message =
      language === 'de'
        ? estimateDetails
          ? `Hallo Milky BOSS Team, ich möchte folgende Auswahl anfragen:\n${estimateDetails}\n\nBitte melden Sie sich für ein kurzes Erstgespräch.`
          : `Hallo Milky BOSS Team, ich interessiere mich für das Paket "${planName}".`
        : estimateDetails
          ? `Hello Milky BOSS Team, I would like to inquire about this selection:\n${estimateDetails}\n\nPlease get in touch for a quick discovery call.`
          : `Hello Milky BOSS Team, I am interested in the package "${planName}".`;

    navigate('/kontakt/', {
      state: {
        service: planName,
        budget: suggestedBudget || '500 € – 1.500 €',
        addons: addons || [],
        total,
        message,
      },
    });
  };

  return (
    <div className="bg-[#090a0f]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-10">
        {routeMeta && <Breadcrumb items={routeMeta.breadcrumbs} />}
        <h1 className="sr-only">
          {language === 'de'
            ? 'Festpreise & Live-Kalkulator (§ 19 UStG) | Milky BOSS Agency'
            : 'Fixed Prices & Live Estimator (§ 19 UStG) | Milky BOSS Agency'}
        </h1>
      </div>

      <PricingSection onSelectPlan={handleSelectPlan} />
    </div>
  );
};

export default PricingPage;
