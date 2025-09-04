import { Link } from 'react-router-dom'
import SearchBar from '../../shared/search-bar/search-bar.component'

import styles from './navigation-bar.module.scss'
import { useState } from 'react'

const NAV_LINKS = [
  {
    name: 'Home',
    link: '/',
    selected: true,
  },
  {
    name: 'Shop',
    link: '/shop',
    selected: false,
  },
  {
    name: 'About',
    link: '/about',
    selected: false,
  },
  {
    name: 'Contact Us',
    link: '/contact-us',
    selected: false,
  },
]

function NavigationBar() {
  let [state, setState] = useState(NAV_LINKS)

  return (
    <nav className={styles.wrapper}>
      <section className={styles.container}>
        <section className={styles.sections}>
          <img src='/wingman-depot-logo.svg' alt='Logo icon' />
        </section>
        <section className={styles.sections}>
          <SearchBar size='normal' />
        </section>
        <section
          className={`${styles.container} ${styles.nav_links} ${styles.sections}`}
        >
          {state.map(item => (
            <Link
              key={item.name}
              onClick={() => {
                const updatedLinks = state.map(link => ({
                  ...link,
                  selected: link.name === item.name,
                }))
                setState(updatedLinks)
              }}
              className={`${styles.nav_link} ${
                item.selected ? styles.nav_link__selected : ''
              }`}
              to={item.link}
            >
              {item.name}
            </Link>
          ))}
        </section>
        <section
          className={`${styles.container__cart__profile} ${styles.sections}`}
        >
          <Link to='/cart'>
            <img src='/cart.svg' alt='cart icon' />
          </Link>
          <img src='/user.svg' alt='user profile icon' />
        </section>
      </section>
    </nav>
  )
}

export default NavigationBar
