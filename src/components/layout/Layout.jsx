import { useEffect } from 'react'
import { Outlet, useLocation } from 'react-router'
import Navigation from './Navigation.jsx'
import Footer from './Footer.jsx'
import useFavorites from '../../hooks/useFavorites.js'

function Layout() {
  const { hash, pathname } = useLocation()
  const { favoris } = useFavorites()

  // Fait défiler jusqu'à la section demandée (#inspiration), sinon en haut
  useEffect(() => {
    if (hash) {
      document.querySelector(hash)?.scrollIntoView()
    } else {
      window.scrollTo(0, 0)
    }
  }, [hash, pathname])

  return (
    <>
      <Navigation nombreFavoris={favoris.length} />
      <main>
        <Outlet />
      </main>
      <Footer />
    </>
  )
}

export default Layout
