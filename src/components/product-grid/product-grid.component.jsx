import ProductCard from '../product-card/product-card.component'

import { products } from '../../constants/products-data.constants'

import styles from './product-grid.module.scss'
import SearchBar from '../../shared/search-bar/search-bar.component'

const CATEGORIES_TYPE = [
  {
    category: 'Helmet',
    isSelected: false,
    items: 1,
  },
  {
    category: 'Visor Covers',
    isSelected: false,
    items: 4,
  },
  {
    category: 'Flight Suits',
    isSelected: false,
    items: 1,
  },
  {
    category: 'T-Shirts',
    isSelected: false,
    items: 1,
  },
  {
    category: 'Patches',
    isSelected: false,
    items: 1,
  },
]

const ProductGrid = () => {
  return (
    <main className={styles.container}>
      <section className={styles.category}>
        <h1 className={styles.heading}>Categories</h1>
        <div></div>
        <SearchBar size='small' />
        <div>
          {CATEGORIES_TYPE.map(category => (
            <div className={`${styles.category_container}`}>
              <input
                type='checkbox'
                name={category.category}
                checked={category.isSelected}
              />
              <p>
                {category.category}{' '}
                <span className={styles.span}>({category.items})</span>
              </p>
            </div>
          ))}
        </div>
      </section>
      <section className={styles.grid}>
        {products.map(product => (
          <ProductCard key={product.id} product={product} />
        ))}
      </section>
    </main>
  )
}

export default ProductGrid
