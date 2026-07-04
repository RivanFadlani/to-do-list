// Library
import { useState } from "react";

// Component
import Item from "./Item";

// Type
import type { StuffProps } from "../types";
import type { ItemData } from "../types";

const Stuff = ({ items, onDelete, onChecked, onClear }: StuffProps) => {
  const [sortBy, setSortBy] = useState("")

  let sortedItems: ItemData[] = items

  switch (sortBy) {
    case 'name':
      sortedItems = items.slice().sort((a, b) => a.name.localeCompare(b.name))
      break;
    case 'checked':
      // checked: boolean (true = 1 | false = 0)
      // jika a = false (0) dan b = true (1)
      // Rumus b - a -> 1 - 0 = 1 (> 0): a diletakkan SETELAH b (b naik ke atas)
      // * parameter a dan b diambil dari object yang disimpan state items
      sortedItems = items.slice().sort((a, b) => Number(b.checked) - Number(a.checked))
      break
    default:
      sortedItems = items
      break;
  }

  return (
    <>
      <section className="list">
        <ul>
          {sortedItems.map((item) => (
            <Item item={item} key={item.id} onDelete={onDelete} onChecked={onChecked} />
          ))}
        </ul>
      </section>

      <section className="actions">
        <select value={sortBy} onChange={(e) => setSortBy(e.target.value)}>
          <option value="input">Sort by input order</option>
          <option value="name">Sort by item name</option>
          <option value="checked">Sort by checked</option>
        </select>
        <button onClick={onClear}>Clear list</button>
      </section>
    </>
  )
}

export default Stuff
