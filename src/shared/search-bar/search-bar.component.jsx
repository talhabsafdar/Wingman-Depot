import styles from './search-bar.module.scss'

function SearchBar() {
  return (
    <div className={styles.container}>
      <img src='/search.svg' alt='search icon' />
      <input className={styles.input} type='text' placeholder='Search'></input>
    </div>
  )
}

export default SearchBar
