import PropTypes from './prop-types'

type Props = { amount: number; postage: number }

export function Total({ amount, postage }: Props) {
  return <p>With postage: €{amount + postage}</p>
}

Total.propTypes = {
  amount: PropTypes.number.isRequired,
  postage: PropTypes.number.isRequired,
}
