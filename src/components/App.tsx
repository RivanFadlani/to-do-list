// Library
import { useState } from "react"

// Component
import Header from "./Header"
import Form from "./Form"
import Stuff from "./Stuff"
import Footer from "./Footer"

// Type
import type { ItemData } from "../types"
import { seedData } from "../data/seed"

const TodoApp = () => {
  const [items, setItems] = useState(seedData)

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





export default TodoApp
