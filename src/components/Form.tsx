// Library
import { useState } from "react"

// Type
import type { FormProps } from "../types"
import type { ItemData } from "../types"

const Form = ({ onAdd }: FormProps) => {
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

export default Form
