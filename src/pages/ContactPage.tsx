import React from 'react';
import { useLocation, useSearchParams } from 'react-router-dom';
import { Breadcrumb } from '../components/Breadcrumb';
import { ContactSection } from '../components/ContactSection';
import { useLanguage } from '../context/LanguageContext';
import { getRouteMeta } from '../seo/routesMeta';
import { ContactPrefillState } from '../types';

export const ContactPage: React.FC = () => {
  const { language } = useLanguage();
  const location = useLocation();
  const [searchParams] = useSearchParams();
  const routeMeta = getRouteMeta('/kontakt/');

  const state = (location.state as ContactPrefillState | null) || null;
  const queryService = searchParams.get('service') || undefined;

  const prefilledService =
    state?.service ||
    queryService ||
    (language === 'de'
      ? 'High-Converting Websites & Landingpages'
      : 'High-Converting Websites & Landing Pages');

  const prefilledMessage =
    state?.message ||
    (queryService
      ? language === 'de'
        ? `Hallo Milky BOSS Team, ich interessiere mich für "${queryService}". Bitte kontaktieren Sie mich für ein kostenloses Erstgespräch.`
        : `Hello Milky BOSS Team, I am interested in "${queryService}". Please contact me for a free introductory consultation.`
      : '');

  return (
    <div className="bg-[#090a0f]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-10">
        {routeMeta && <Breadcrumb items={routeMeta.breadcrumbs} />}
        <h1 className="sr-only">
          {language === 'de'
            ? 'Kontakt & Erstgespräch | Milky BOSS Agency Köln'
            : 'Contact & Consultation | Milky BOSS Agency Cologne'}
        </h1>
      </div>

      <ContactSection
        prefilledService={prefilledService}
        prefilledMessage={prefilledMessage}
        prefilledBudget={state?.budget || '500 € – 1.500 €'}
        prefilledAddons={state?.addons || []}
        prefilledTotal={state?.total}
      />
    </div>
  );
};

export default ContactPage;
