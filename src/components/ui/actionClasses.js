// One visual source of truth for link-shaped and button-shaped primary actions.
// Compact is the common size for "بیشتر / کمتر"; card is the purchase action.
const base = 'gold-action'
const sizes = { default: 'gold-action-default', compact: 'gold-action-compact', card: 'gold-action-card' }

export function actionClasses(size = 'default', className = '') {
  return [base, sizes[size] ?? sizes.default, className].filter(Boolean).join(' ')
}
