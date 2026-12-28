import { Link } from 'react-router-dom'
import { actionClasses } from './actionClasses.js'
import '../../styles/shared-actions.css'

export default function ActionLink({ to, children, size = 'default', className = '', ...props }) {
  return <Link {...props} to={to} className={actionClasses(size,className)}>{children}</Link>
}
