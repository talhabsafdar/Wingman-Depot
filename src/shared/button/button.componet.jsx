import styles from './button.module.scss'

function Button({ title, onClick, type, size }) {
  return (
    <button className={`${styles.button} ${type} ${size}`} onClick={onClick}>
      {title}
    </button>
  )
}

export default Button
