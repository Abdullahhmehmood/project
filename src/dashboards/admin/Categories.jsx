import { useState } from 'react'
import { Pencil, Trash2, Plus } from 'lucide-react'
import Button from '../../components/Button'
import FormInput from '../../components/FormInput'
import Modal from '../../components/Modal'
import { useAppStore } from '../../hooks/useAppStore'

export default function AdminCategories() {
  const { categories, addCategory, updateCategory, deleteCategory } = useAppStore()
  const [open, setOpen] = useState(false)
  const [editing, setEditing] = useState(null)
  const [form, setForm] = useState({ name: '', description: '', icon: 'BookOpen' })

  const openCreate = () => {
    setEditing(null)
    setForm({ name: '', description: '', icon: 'BookOpen' })
    setOpen(true)
  }

  const openEdit = (cat) => {
    setEditing(cat)
    setForm({ name: cat.name, description: cat.description, icon: cat.icon || 'BookOpen' })
    setOpen(true)
  }

  const save = (e) => {
    e.preventDefault()
    if (!form.name.trim()) return
    if (editing) updateCategory(editing.id, form)
    else addCategory(form)
    setOpen(false)
  }

  return (
    <div className="space-y-4">
      <div className="flex justify-end">
        <Button onClick={openCreate}>
          <Plus size={16} /> Add Category
        </Button>
      </div>

      <div className="grid gap-4 md:grid-cols-2">
        {categories.map((cat) => (
          <div key={cat.id} className="rounded-2xl border border-slate-100 bg-white p-5 shadow-card">
            <div className="flex items-start justify-between gap-3">
              <div>
                <h3 className="font-bold text-navy">{cat.name}</h3>
                <p className="mt-1 text-sm text-muted">{cat.description}</p>
                <p className="mt-2 text-xs text-muted">{cat.subjects?.length || 0} subjects</p>
              </div>
              <div className="flex gap-1">
                <button type="button" className="rounded-lg p-2 text-muted hover:bg-surface hover:text-primary" onClick={() => openEdit(cat)}>
                  <Pencil size={16} />
                </button>
                <button type="button" className="rounded-lg p-2 text-muted hover:bg-red-50 hover:text-red-600" onClick={() => deleteCategory(cat.id)}>
                  <Trash2 size={16} />
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>

      <Modal open={open} onClose={() => setOpen(false)} title={editing ? 'Edit Category' : 'Add Category'}>
        <form onSubmit={save} className="space-y-4">
          <FormInput label="Name" value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} required />
          <FormInput as="textarea" label="Description" value={form.description} onChange={(e) => setForm({ ...form, description: e.target.value })} />
          <FormInput label="Icon key" value={form.icon} onChange={(e) => setForm({ ...form, icon: e.target.value })} />
          <div className="flex justify-end gap-2">
            <Button type="button" variant="soft" onClick={() => setOpen(false)}>
              Cancel
            </Button>
            <Button type="submit">Save</Button>
          </div>
        </form>
      </Modal>
    </div>
  )
}
