// Type
import type { FooterProps } from "../types"

const Footer = ({ items }: FooterProps) => {
  if (items.length === 0) {
    return (
      <footer>
        <div className="stats">
          No items here
        </div>
      </footer>
    )
  }

  const totalItems = items.length
  // checked secara default sudah truthy
  const checkedItems = items.filter((item) => item.checked).length
  const percetage = Math.round((checkedItems / totalItems) * 100)

  return (
    <footer>
      <div className="stats">
        <span>{checkedItems} out of {totalItems} items purchased ({percetage}%)</span>
      </div>
    </footer>
  )
}

export default Footer
