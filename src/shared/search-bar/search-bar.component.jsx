import styles from './search-bar.module.scss'

const SEARCHBAR_SIZE = {
  small: '16rem',
  normal: '23.25rem',
}

function SearchBar({ size }) {
  return (
    <div className={styles.container} style={{ width: SEARCHBAR_SIZE[size] }}>
      <img src='/search.svg' alt='search icon' />
      <input className={styles.input} type='text' placeholder='Search'></input>
    </div>
  )
}

export default SearchBar
