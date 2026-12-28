import { actionClasses } from './actionClasses.js'
import '../../styles/shared-actions.css'

export default function ActionButton({ type = 'button', children, size = 'default', className = '', ...props }) {
  return <button {...props} type={type} className={actionClasses(size,className)}>{children}</button>
}
