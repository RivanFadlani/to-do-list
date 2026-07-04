import React, { useState } from "react"

interface ItemData {
  id: number
  name: string
  quantity: number
  checked: boolean
}

interface ItemProps {
  item: ItemData
  onDelete: (id: number) => void
  onChecked: (id: number) => void
  // tambahkan lagi jika tambah props
}

const stuffList = new Array<ItemData>

const stuff1: ItemData = {
  id: 1,
  name: "Nintendo Switch 2",
  quantity: 1,
  checked: true
}

stuffList.push(stuff1)

const TodoApp = () => {
  const [items, setItems] = useState(stuffList)

  const handleAddItem = (item: ItemData) => {
    // ingat! spread operator itu artinya mengurai, jadi kalau divisualisasikan akan seperti ini
    // [{object}, '+ satu object' {object}]
    setItems([...items, item])
  }

  const handleChecked = (id: number) => {
    const itemChecked = items.map((item) => item.id === id ? { ...item, checked: !item.checked } : item)

    setItems(itemChecked)
  }

  const handleDelete = (id: number) => {
    // .filter() akan mengembalikan array baru berisi item yang id-nya TIDAK sama dengan id
    const deleteItem = items.filter((item) => item.id !== id)

    setItems(deleteItem)

    // * cara lebih ringkas
    // setItems((items) => items.filter((item) => item.id !== id))
  }

  const handleClear = () => {
    setItems([])
  }

  return (
    <div className="app">

      <Header />

      <Form onAdd={handleAddItem} />

      <Stuff items={items} onDelete={handleDelete} onChecked={handleChecked} onClear={handleClear} />

      <Footer items={items} />

    </div>)
}

const Header = () => {
  return (
    <header>
      <h1>My Shopping List</h1>
    </header>
  )
}

const Form = ({ onAdd }: { onAdd: (item: ItemData) => void }) => {
  const [name, setName] = useState("")
  const [quantity, setQuantity] = useState(1)

  // buat rest parameter (array) dengan 10 index
  // pada map(), kita hanya butuh parameter i (index) saja
  // agar array dihitung dari 1, maka tiap index akan ditambah 1 (+1)
  const quantityNum = [...Array(10)].map((_, i) => (<option key={i + 1} value={i + 1}>{i + 1}</option>))

  const handleSubmit = (e: React.SubmitEvent<HTMLFormElement>) => {
    e.preventDefault()

    // kalau state name falsy, langsung keluar dari function handle
    if (!name) return

    const newItem: ItemData = { name: name, quantity: quantity, checked: false, id: Date.now() }
    console.log(newItem);

    onAdd(newItem)

    setName("")
    setQuantity(1)
  }

  return (
    <section className="form">
      <form onSubmit={handleSubmit}>
        <h3>What are U Shopping For?</h3>
        <div>
          {/* state mengambil value dari event handler yang menargetkan value dari option */}
          <select value={quantity} onChange={(e) => setQuantity(Number(e.target.value))}>
            {quantityNum}
          </select>
          <input type="text" placeholder="Item Name..." value={name} onChange={(e) => setName(e.target.value)} />

          <button>Add</button>
        </div>
      </form>
    </section>
  )
}

const Stuff = ({ items, onDelete, onChecked, onClear }: { items: ItemData[]; onDelete: (id: number) => void; onChecked: (id: number) => void; onClear: () => void }) => {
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

const Footer = ({ items }: { items: ItemData[] }) => {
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

export default TodoApp
