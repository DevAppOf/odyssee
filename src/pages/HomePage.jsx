import Hero from '../components/home/Hero.jsx'
import CountriesPage from './CountriesPage.jsx'
import QuoteSection from '../components/home/QuoteSection.jsx'

function HomePage() {
  return (
    <>
      <Hero />
      {/* La liste d'Aliou, placée ici comme sur la maquette */}
      <CountriesPage />
      <QuoteSection />
    </>
  )
}

export default HomePage
