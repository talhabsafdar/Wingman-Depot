import { Link } from 'react-router-dom'
import SearchBar from '../../shared/search-bar/search-bar.component'

import styles from './navigation-bar.module.scss'

const NAV_LINKS = [
  {
    name: 'Home',
    link: '/',
    selected: true,
  },
  {
    name: 'Shop',
    link: '/',
    selected: false,
  },
  {
    name: 'About',
    link: '/',
    selected: false,
  },
  {
    name: 'Contact Us',
    link: '/',
    selected: false,
  },
]

function NavigationBar() {
  return (
    <nav className={styles.wrapper}>
      <section className={styles.container}>
        <section className={styles.sections}>
          <img src='/wingman-depot-logo.svg' alt='Logo icon' />
        </section>
        <section className={styles.sections}>
          <SearchBar />
        </section>
        <section
          className={`${styles.container} ${styles.nav_links} ${styles.sections}`}
        >
          {NAV_LINKS.map(item => (
            <Link
              key={item.name}
              onClick={() => {
                NAV_LINKS.forEach(link => {
                  link.name === item.name
                    ? (link.selected = true)
                    : (link.selected = false)
                })
                console.log(NAV_LINKS)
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
          <img src='/cart.svg' alt='cart icon' />
          <img src='/user.svg' alt='user profile icon' />
        </section>
      </section>
    </nav>
  )
}

export default NavigationBar
