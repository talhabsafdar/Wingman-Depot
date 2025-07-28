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
        <section>
          <img src='/wingman-depot-logo.svg' />
        </section>
        <section>
          <SearchBar />
        </section>
        <section className={(styles.container, styles.nav_links)}>
          {NAV_LINKS.map(item => (
            <Link to={item.link}>{item.name}</Link>
          ))}
        </section>
        <section>
          <img src='/cart.svg' alt='cart icon' />
          <img src='/user.svg' alt='user profile icon' />
        </section>
      </section>
    </nav>
  )
}

export default NavigationBar
