import { useState } from 'react'
import type { Shoe } from '../types'

type Props = {
  shoes: Shoe[]
  onAdd: (name: string, brand: string) => void
}

export function ShoesTab({ shoes, onAdd }: Props) {
  const [open, setOpen] = useState(false)
  const [name, setName] = useState('')
  const [brand, setBrand] = useState('')

  const submit = () => {
    const n = name.trim()
    if (!n) return
    onAdd(n, brand.trim())
    setName('')
    setBrand('')
    setOpen(false)
  }

  return (
    <section className="panel shoes-panel">
      <div className="shoes-toolbar">
        <h2 className="panel-title">Shoes</h2>
        <button type="button" className="btn-primary btn-add-shoe" onClick={() => setOpen(true)}>
          Add shoe
        </button>
      </div>

      {shoes.length === 0 ? (
        <p className="empty-state">Track your rotations. Add a shoe pair to get started.</p>
      ) : (
        <ul className="shoe-list">
          {shoes.map((s) => (
            <li key={s.id} className="shoe-card">
              <div className="shoe-icon" aria-hidden="true">
                <svg viewBox="0 0 48 28" width="48" height="28">
                  <path
                    d="M4 18 Q8 12 22 11 L38 9 Q46 10 42 22 L36 23 L14 23 Q6 22 4 18 Z"
                    fill="currentColor"
                    opacity="0.9"
                  />
                </svg>
              </div>
              <div>
                <div className="shoe-name">{s.name}</div>
                {s.brand && <div className="shoe-brand">{s.brand}</div>}
              </div>
            </li>
          ))}
        </ul>
      )}

      {open && (
        <div className="modal-backdrop" role="presentation" onClick={(e) => e.target === e.currentTarget && setOpen(false)}>
          <div className="modal" role="dialog" aria-labelledby="add-shoe-title">
            <h3 id="add-shoe-title">Add shoe</h3>
            <label className="field">
              <span>Name</span>
              <input value={name} onChange={(e) => setName(e.target.value)} placeholder="e.g. Daily trainer" />
            </label>
            <label className="field">
              <span>Brand</span>
              <input value={brand} onChange={(e) => setBrand(e.target.value)} placeholder="Optional" />
            </label>
            <div className="modal-actions">
              <button type="button" className="btn-secondary" onClick={() => setOpen(false)}>
                Cancel
              </button>
              <button type="button" className="btn-primary" onClick={submit}>
                Save
              </button>
            </div>
          </div>
        </div>
      )}
    </section>
  )
}
