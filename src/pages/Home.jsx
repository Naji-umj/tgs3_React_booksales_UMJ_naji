import React, { useState } from 'react'
import { books as initialBooks } from '../Utils/books.js'
import BookCard from '../components/BookCard.jsx'
import { Link } from 'react-router-dom'

export default function Home() {
  const [list, setList] = useState(initialBooks)
  const [form, setForm] = useState({ title:'', author:'', price:'', stock:'', year:'', cover:'' })

  const handleChange = (e) => {
    const { name, value } = e.target
    setForm(prev => ({ ...prev, [name]: value }))
  }

  const addBook = (e) => {
    e.preventDefault()
    if (!form.title || !form.author) return alert('Title & Author wajib diisi')
    const newId = Math.max(...list.map(b => b.id)) + 1
    setList(prev => ([
      ...prev,
      {
        id: newId,
        title: form.title,
        author: form.author,
        price: Number(form.price || 0),
        stock: Number(form.stock || 0),
        year: Number(form.year || new Date().getFullYear()),
        cover: form.cover || `https://picsum.photos/120/160?${newId}`
      }
    ]))
    setForm({ title:'', author:'', price:'', stock:'', year:'', cover:'' })
  }

  const addDummy = () => {
    const newId = Math.max(...list.map(b => b.id)) + 1
    setList(prev => ([
      ...prev,
      { id:newId, title:'Buku Baru', author:'Anonim', price:50000, stock:1, year:2025, cover:`https://picsum.photos/120/160?${newId}` }
    ]))
  }

  return (
    <div className="container">
      <h1>Home</h1>

      <details style={{marginBottom: 8}}>
        <summary className="btn">Tambah Buku (Form Hooks)</summary>
        <form className="form" onSubmit={addBook}>
          <label>Judul<input name="title" value={form.title} onChange={handleChange} placeholder="mis. Clean Code" /></label>
          <label>Penulis<input name="author" value={form.author} onChange={handleChange} placeholder="mis. Robert C. Martin" /></label>
          <label>Harga (Rp)<input type="number" name="price" value={form.price} onChange={handleChange} placeholder="90000" /></label>
          <label>Stok<input type="number" name="stock" value={form.stock} onChange={handleChange} placeholder="5" /></label>
          <label>Tahun<input type="number" name="year" value={form.year} onChange={handleChange} placeholder="2025" /></label>
          <label className="full">URL Cover (opsional)<input name="cover" value={form.cover} onChange={handleChange} placeholder="https://..." /></label>
          <button className="btn primary full" type="submit">Simpan</button>
        </form>
      </details>

      <button className="btn" onClick={addDummy}>Tambah 1 Buku (Dummy)</button>
      <div className="grid" style={{marginTop: 12}}>
        {list.map(b => <BookCard key={b.id} book={b} />)}
      </div>

      <p style={{marginTop:16}}><Link to="/book">Ke halaman Book →</Link></p>
    </div>
  )
}
