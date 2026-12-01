import { useState } from 'react'
import FormInput from '../../components/FormInput'
import Button from '../../components/Button'
import { useAppStore } from '../../hooks/useAppStore'

export default function AdminLocations() {
  const { locations, setLocations, showToast } = useAppStore()
  const [province, setProvince] = useState(Object.keys(locations)[0] || '')
  const [city, setCity] = useState('')
  const [newArea, setNewArea] = useState('')
  const [newCity, setNewCity] = useState('')

  const cities = province ? Object.keys(locations[province] || {}) : []
  const areas = province && city ? locations[province][city] || [] : []

  const addCity = () => {
    if (!province || !newCity.trim()) return
    setLocations((prev) => ({
      ...prev,
      [province]: {
        ...prev[province],
        [newCity]: prev[province]?.[newCity] || [],
      },
    }))
    setNewCity('')
    showToast('City added')
  }

  const addArea = () => {
    if (!province || !city || !newArea.trim()) return
    setLocations((prev) => ({
      ...prev,
      [province]: {
        ...prev[province],
        [city]: [...(prev[province][city] || []), newArea],
      },
    }))
    setNewArea('')
    showToast('Area added')
  }

  return (
    <div className="grid gap-6 lg:grid-cols-2">
      <section className="rounded-2xl border border-slate-100 bg-white p-6 shadow-card">
        <h2 className="mb-4 text-lg font-bold text-navy">Location Hierarchy</h2>
        <FormInput
          as="select"
          label="Province"
          value={province}
          onChange={(e) => {
            setProvince(e.target.value)
            setCity('')
          }}
          options={Object.keys(locations).map((p) => ({ value: p, label: p }))}
        />
        <div className="mt-4 space-y-2">
          <p className="text-sm font-semibold text-muted">Cities</p>
          {cities.map((c) => (
            <button
              key={c}
              type="button"
              onClick={() => setCity(c)}
              className={`block w-full rounded-xl px-3 py-2 text-left text-sm font-medium ${
                city === c ? 'bg-primary text-white' : 'bg-surface text-text hover:bg-light-blue'
              }`}
            >
              {c}
            </button>
          ))}
        </div>
        {city && (
          <div className="mt-4">
            <p className="mb-2 text-sm font-semibold text-muted">Areas in {city}</p>
            <div className="flex flex-wrap gap-2">
              {areas.map((a) => (
                <span key={a} className="rounded-lg bg-light-blue px-2.5 py-1 text-xs font-medium text-primary">
                  {a}
                </span>
              ))}
            </div>
          </div>
        )}
      </section>

      <section className="space-y-4">
        <div className="rounded-2xl border border-slate-100 bg-white p-6 shadow-card">
          <h3 className="mb-3 font-bold text-navy">Add City</h3>
          <FormInput label="City name" value={newCity} onChange={(e) => setNewCity(e.target.value)} />
          <Button className="mt-3" onClick={addCity}>
            Add City
          </Button>
        </div>
        <div className="rounded-2xl border border-slate-100 bg-white p-6 shadow-card">
          <h3 className="mb-3 font-bold text-navy">Add Area</h3>
          <p className="mb-3 text-xs text-muted">Select a city on the left first.</p>
          <FormInput label="Area name" value={newArea} onChange={(e) => setNewArea(e.target.value)} />
          <Button className="mt-3" onClick={addArea} disabled={!city}>
            Add Area
          </Button>
        </div>
      </section>
    </div>
  )
}
