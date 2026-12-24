import { buttonClass } from './button-class'
import { styles } from './styles'

export function PriceLink() {
  return (
    <>
      <style>{styles}</style>
      <a href="/prices"
        className={buttonClass({ tone: 'main', size: 'small' })}>
        See the prices
      </a>
    </>
  )
}
