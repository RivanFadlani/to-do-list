// Type
import type { ItemProps } from "../types"

// berikan props tipe data dari interface 'ItemProps'
const Item = ({ item, onDelete, onChecked }: ItemProps) => {
  return (
    <li key={item.id}>
      <input onChange={() => onChecked(item.id)} checked={item.checked} type="checkbox" />
      <span style={item.checked ? { textDecoration: 'line-through' } : {}}><strong>{item.quantity}x</strong> {item.name}</span>
      <button onClick={() => onDelete(item.id)}>&times;</button>
    </li>
  )
}

export default Item
