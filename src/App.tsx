interface ItemData {
  id: number
  name: string
  quantity: number
  checked: boolean
}

interface ItemProps {
  item: ItemData
  // tambahkan lagi jika tambah props
}

const stuffList = new Array

const stuff1: ItemData = {
  id: 1,
  name: "Nintendo Switch 2",
  quantity: 1,
  checked: true
}

stuffList.push(stuff1)

const TodoApp = () => {
  return (
    <div className="app">

      <Header />

      <Form />

      <Stuff />

      <Footer />

    </div>)
}

const Header = () => {
  return (
    <header>
      <h1>My Shopping List</h1>
    </header>
  )
}

const Form = () => {
  return (
    <section className="form">
      <form>
        <h3>What are U Shopping For?</h3>
        <div>
          <select>
            <option value="1">1</option>
            <option value="2">2</option>
            <option value="3">3</option>
            <option value="4">4</option>
            <option value="5">5</option>
          </select>
          <input type="text" placeholder="Item Name..." />

          <button>Add</button>
        </div>
      </form>
    </section>
  )
}

const Stuff = () => {
  return (
    <>
      <section className="list">
        <ul>
          {stuffList.map((item) => (
            <Item item={item} />
          ))}
        </ul>
      </section>

      <section className="actions">
        <select>
          <option value="input">Sort by input order</option>
          <option value="name">Sort by item name</option>
          <option value="checked">Sort by checked</option>
        </select>
        <button>Clear list</button>
      </section>
    </>
  )
}

// berikan props tipe data dari interface 'ItemProps'
const Item = ({ item }: ItemProps) => {
  return (
    <li key={item.id}>
      <input type="checkbox" />
      <span style={item.checked ? { textDecoration: 'line-through' } : {}}>{item.quantity}x {item.name}</span>
      <button>&times;</button>
    </li>
  )
}

const Footer = () => {
  return (
    <footer>
      <div className="stats">
        <span>5 out of 10 items purchased (50%)</span>
      </div>
    </footer>
  )
}

export default TodoApp
