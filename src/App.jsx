import { useState } from 'react'
import './App.css'

function App() {
  const [formData, setFormData] = useState({ place: '', name: '', age: '' })
  const [rows, setRows] = useState([])

  const handleChange = (event) => {
    const { name, value } = event.target
    setFormData((prev) => ({ ...prev, [name]: value }))
  }

  const handleAdd = () => {
    if (!formData.place.trim() || !formData.name.trim() || !formData.age.trim()) {
      return
    }

    setRows((prev) => [
      ...prev,
      {
        id: Date.now(),
        place: formData.place.trim(),
        name: formData.name.trim(),
        age: formData.age.trim(),
      },
    ])

    setFormData({ place: '', name: '', age: '' })
  }

  const handleClear = () => {
    setFormData({ place: '', name: '', age: '' })
  }

  const handleRemove = (id) => {
    setRows((prev) => prev.filter((row) => row.id !== id))
  }

  return (
    <div className="outer-container">
      <div className="inner-container">
        <div className="headline">
          <h1>Add People to Table</h1>
          <p>Enter Place, Name, and Age, then click Add.</p>
        </div>

        <div className="fields-row">
          <label className="field-group">
            <span>Place</span>
            <input
              name="place"
              value={formData.place}
              onChange={handleChange}
              placeholder="e.g. Mumbai"
            />
          </label>

          <label className="field-group">
            <span>Name</span>
            <input
              name="name"
              value={formData.name}
              onChange={handleChange}
              placeholder="e.g. Akash"
            />
          </label>

          <label className="field-group">
            <span>Age</span>
            <input
              name="age"
              value={formData.age}
              onChange={handleChange}
              placeholder="e.g. 24"
            />
          </label>
        </div>

        <div className="button-row">
          <button className="primary-btn" type="button" onClick={handleAdd}>
            Add
          </button>
          <button className="secondary-btn" type="button" onClick={handleClear}>
            Clear
          </button>
        </div>

        <div className="table-card">
          {rows.length === 0 ? (
            <div className="empty-state">No entries yet. Add your first row!</div>
          ) : (
            <table>
              <thead>
                <tr>
                  <th>Place</th>
                  <th>Name</th>
                  <th>Age</th>
                  <th />
                </tr>
              </thead>
              <tbody>
                {rows.map((row) => (
                  <tr key={row.id}>
                    <td>{row.place}</td>
                    <td>{row.name}</td>
                    <td>{row.age}</td>
                    <td>
                      <button className="remove-btn" type="button" onClick={() => handleRemove(row.id)}>
                        Remove
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          )}
        </div>
      </div>
    </div>
  )
}

export default App
