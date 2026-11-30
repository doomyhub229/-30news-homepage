import { useState, useEffect, useRef } from 'react'
import menuIcon from '../assets/images/icon-menu.svg'
import closeIcon from '../assets/images/icon-menu-close.svg'

function Navigation() {

  const [isOpen, setIsOpen] = useState(false)
  const menuButtonRef = useRef(null)

  useEffect(() => {
    function handleKeyDown(event) {
      if (event.key === 'Escape' && isOpen) {
        setIsOpen(false)
        menuButtonRef.current?.focus()
      }
    }

    window.addEventListener('keydown', handleKeyDown)

    return () => {
      window.removeEventListener('keydown', handleKeyDown)
    }
  }, [isOpen])

  useEffect(() => {
    if (!isOpen) return

    const previousOverflow = document.body.style.overflow

    document.body.style.overflow = 'hidden'

    return () => {
      document.body.style.overflow = previousOverflow
    }
  }, [isOpen])

  useEffect(() => {
    const mediaQuery = window.matchMedia('(min-width: 1024px)')

    function handleResize(event) {
      if (event.matches) {
        setIsOpen(false)
      }
    }

    handleResize(mediaQuery)

    mediaQuery.addEventListener('change', handleResize)

    return () => {
      mediaQuery.removeEventListener('change', handleResize)
    }
  }, [])


  function closeMenu() {
    setIsOpen(false)
  }

  return (
    <nav aria-label="Main navigation">

      <div
        className={`menu-overlay ${isOpen ? 'open' : ''}`}
        onClick={closeMenu}
        aria-hidden="true"
      />

      <button
        type="button"
        className="menu-toggle"
        aria-label={isOpen ? 'Close menu' : 'Open menu'}
        aria-expanded={isOpen}
        aria-controls="main-menu"
        onClick={() => setIsOpen(prev => !prev)}
        ref={menuButtonRef}
      >
        <img
          src={isOpen ? closeIcon : menuIcon}
          alt=""
        />
      </button>

      <ul
        id="main-menu"
        className={`nav-list ${isOpen ? 'open' : ''}`}
      >
        <li><a href="#home" onClick={closeMenu}>Home</a></li>
        <li><a href="#new" onClick={closeMenu}>New</a></li>
        <li><a href="#popular" onClick={closeMenu}>Popular</a></li>
        <li><a href="#trending" onClick={closeMenu}>Trending</a></li>
        <li><a href="#categories" onClick={closeMenu}>Categories</a></li>
      </ul>

    </nav>
  )
}

export default Navigation