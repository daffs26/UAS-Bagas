import { useEffect, useState } from 'react'
import Navbar from './components/Navbar.jsx'
import Cta from './components/Cta.jsx'
import Footer from './components/Footer.jsx'
import ScrollTopButton from './components/ScrollTopButton.jsx'
import ChatButton from './components/ChatButton.jsx'
import Home from './pages/Home.jsx'
import HomeTwo from './pages/HomeTwo.jsx'
import OurYachts from './pages/OurYachts.jsx'
import BlogGrid from './pages/BlogGrid.jsx'
import BlogDetails from './pages/BlogDetails.jsx'
import BlogCategory from './pages/BlogCategory.jsx'
import DestinationDetails from './pages/DestinationDetails.jsx'
import Contact from './pages/Contact.jsx'

const parseRoute = (hash) => {
  if (hash === '#/home-two') {
    return { route: 'home-two', destinationSlug: 'all', blogSlug: '' }
  }
  if (hash === '#/our-yachts') {
    return { route: 'our-yachts', destinationSlug: 'all', blogSlug: '' }
  }
  if (hash === '#/blog') {
    return { route: 'blog', destinationSlug: 'all', blogSlug: '' }
  }
  if (hash.startsWith('#/blog/category/')) {
    return { route: 'blog-category', destinationSlug: 'all', blogSlug: '' }
  }
  if (hash.startsWith('#/blog/')) {
    const slug = hash.replace('#/blog/', '')
    return { route: 'blog-details', destinationSlug: 'all', blogSlug: slug }
  }
  if (hash === '#/contact') {
    return { route: 'contact', destinationSlug: 'all', blogSlug: '' }
  }
  if (hash === '#/destination-details' || hash.startsWith('#/destination-details/')) {
    const slug = hash.replace('#/destination-details', '').replace(/^\//, '') || 'all'
    return { route: 'destination-details', destinationSlug: slug, blogSlug: '' }
  }
  if (hash === '' || hash === '#/' || hash === '#/home') {
    return { route: 'home', destinationSlug: 'all', blogSlug: '' }
  }
  return null
}

const getInitialState = () => parseRoute(window.location.hash) || { route: 'home', destinationSlug: 'all', blogSlug: '' }

export default function App() {
  const [navState, setNavState] = useState(getInitialState)

  useEffect(() => {
    const onHash = () => {
      const hash = window.location.hash
      const parsed = parseRoute(hash)
      if (parsed) {
        setNavState((prev) => {
          if (
            prev.route !== parsed.route ||
            prev.destinationSlug !== parsed.destinationSlug ||
            prev.blogSlug !== parsed.blogSlug
          ) {
            window.scrollTo({ top: 0, behavior: 'smooth' })
          }
          return parsed
        })
        return
      }

      // Section anchor (e.g. #yacht-rent, #destinations, #blog, #contact):
      // keep current route and scroll smoothly to target element.
      const targetId = hash.replace(/^#/, '')
      const el = document.getElementById(targetId)
      if (el) {
        el.scrollIntoView({ behavior: 'smooth' })
      }
    }

    window.addEventListener('hashchange', onHash)
    return () => window.removeEventListener('hashchange', onHash)
  }, [])

  return (
    <>
      <Navbar route={navState.route} />
      {navState.route === 'home-two' ? (
        <HomeTwo />
      ) : navState.route === 'our-yachts' ? (
        <OurYachts />
      ) : navState.route === 'blog' ? (
        <BlogGrid />
      ) : navState.route === 'blog-category' ? (
        <BlogCategory />
      ) : navState.route === 'blog-details' ? (
        <BlogDetails slug={navState.blogSlug} />
      ) : navState.route === 'destination-details' ? (
        <DestinationDetails initialDestination={navState.destinationSlug} />
      ) : navState.route === 'contact' ? (
        <Contact />
      ) : (
        <Home />
      )}
      <Cta />
      <Footer />
      <ScrollTopButton />
      <ChatButton />
    </>
  )
}
