import { useEffect } from 'react'
import { Outlet, useLocation } from 'react-router'
import Navigation from './Navigation.jsx'
import Footer from './Footer.jsx'

function Layout() {
  const { hash, pathname } = useLocation()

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
      <Navigation />
      <main>
        <Outlet />
      </main>
      <Footer />
    </>
  )
}

export default Layout
