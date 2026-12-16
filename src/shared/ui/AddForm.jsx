import { useState } from 'react'
import Button from './Button'

export default function AddForm({ placeholder, onAdd, className }) {
  const [text, setText] = useState('')

  const handleSubmit = (event) => {
    event.preventDefault()
    const value = text.trim()
    if (!value) return
    onAdd(value)
    setText('')
  }

  return (
    <form className={`add-form ${className}`} onSubmit={handleSubmit}>
      <input
        className="field"
        value={text}
        onChange={(event) => setText(event.target.value)}
        placeholder={placeholder}
        aria-label={placeholder}
      />
      <Button type="submit">Добавить</Button>
    </form>
  )
}
