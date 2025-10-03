import React from 'react'
import { books } from '../Utils/books.js'
import BookCard from '../components/BookCard.jsx'
import { Link } from 'react-router-dom'

export default function Book() {
  return (
    <div className="container">
      <h1>Book</h1>
      <div className="grid">
        {books.map(b => <BookCard key={b.id} book={b} />)}
      </div>
      <p style={{marginTop:16}}><Link to="/">← Kembali ke Home</Link></p>
    </div>
  )
}
