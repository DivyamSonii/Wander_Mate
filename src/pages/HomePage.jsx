import React, { useRef } from 'react';
import { useToast } from '../hooks/useToast';
import { useTheme } from '../hooks/useTheme';
import { useTravelPlanner } from '../hooks/useTravelPlanner';
import Navbar from '../components/Navbar';
import HeroSection from '../components/HeroSection';
import DestinationBanner from '../components/DestinationBanner';
import CurrencyCalculator from '../components/CurrencyCalculator';
import WeatherSection from '../components/WeatherSection';
import MapSection from '../components/MapSection';
import AttractionsSection from '../components/AttractionsSection';
import LawsSection from '../components/LawsSection';
import EmergencySection from '../components/EmergencySection';
import GuideSection from '../components/GuideSection';
import TranslatorSection from '../components/TranslatorSection';
import ToastContainer from '../components/ToastContainer';
import Footer from '../components/Footer';

function HomePage() {
  const dashboardRef = useRef(null);
  const { toasts, showToast } = useToast();
  const { theme, toggleTheme } = useTheme(showToast);
  const planner = useTravelPlanner(showToast, dashboardRef);

  return (
    <>
      <Navbar theme={theme} toggleTheme={toggleTheme} />

      <HeroSection
        mode={planner.mode}
        switchTravelMode={planner.switchTravelMode}
        homeCountryCode={planner.homeCountryCode}
        setHomeCountryCode={planner.setHomeCountryCode}
        destCountryCode={planner.destCountryCode}
        onDestCountryChange={planner.onDestCountryChange}
        intlDestCity={planner.intlDestCity}
        setIntlDestCity={planner.setIntlDestCity}
        homeState={planner.homeState}
        setHomeState={planner.setHomeState}
        destState={planner.destState}
        onDestStateChange={planner.onDestStateChange}
        indiaDestCity={planner.indiaDestCity}
        setIndiaDestCity={planner.setIndiaDestCity}
        startDate={planner.startDate}
        setStartDate={planner.setStartDate}
        endDate={planner.endDate}
        setEndDate={planner.setEndDate}
        handleTravelSubmit={planner.handleTravelSubmit}
      />

      {/* Main Content Dashboard */}
      <main
        className="container main-content"
        id="dashboard"
        ref={dashboardRef}
        style={{ display: planner.showDashboard ? 'flex' : 'none' }}
      >
        <DestinationBanner
          mode={planner.mode}
          destinationTitle={planner.destinationTitle}
          submittedStartDate={planner.submittedStartDate}
          submittedEndDate={planner.submittedEndDate}
          cityCoords={planner.cityCoords}
        />

        <CurrencyCalculator
          mode={planner.mode}
          calcAmount={planner.calcAmount}
          setCalcAmount={planner.setCalcAmount}
          calcFromCurr={planner.calcFromCurr}
          setCalcFromCurr={planner.setCalcFromCurr}
          calcToCurr={planner.calcToCurr}
          setCalcToCurr={planner.setCalcToCurr}
          exchangeRates={planner.exchangeRates}
          ratesOffline={planner.ratesOffline}
          swapCurrencies={planner.swapCurrencies}
        />

        <WeatherSection
          weatherDaily={planner.weatherDaily}
          weatherLoading={planner.weatherLoading}
          weatherUnavailable={planner.weatherUnavailable}
        />

        <MapSection
          showDashboard={planner.showDashboard}
          cityCoords={planner.cityCoords}
          destCity={planner.destCity}
        />

        <AttractionsSection
          destCity={planner.destCity}
          attractions={planner.attractions}
          attractionsLoading={planner.attractionsLoading}
          attractionsStatus={planner.attractionsStatus}
        />

        <LawsSection
          submittedMode={planner.submittedMode}
          destCountry={planner.destCountry}
          submittedDestState={planner.submittedDestState}
        />

        <EmergencySection
          submittedMode={planner.submittedMode}
          destCountry={planner.destCountry}
        />

        <GuideSection destCity={planner.destCity} />

        <TranslatorSection />
      </main>

      <ToastContainer toasts={toasts} />

      <Footer />
    </>
  );
}

export default HomePage;
