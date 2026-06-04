import { useState, useEffect } from 'react'
import api from '../api/axios'

const inputClass = "w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"

export default function Positions() {
  const [list, setList] = useState([])
  const [open, setOpen] = useState(false)
  const [edit, setEdit] = useState(null)
  const [form, setForm] = useState({ PosName: '', RequiredQualification: '' })
  const [err, setErr] = useState('')

  useEffect(() => { fetchData() }, [])

  const fetchData = async () => {
    const r = await api.get('/positions')
    setList(r.data)
  }

  const submit = async (e) => {
    e.preventDefault()
    setErr('')
    try {
      edit
        ? await api.put(`/positions/${encodeURIComponent(edit.PosName)}`, form)
        : await api.post('/positions', form)
      setOpen(false)
      fetchData()
    } catch (e) {
      setErr(e.response?.data?.error || 'Error')
    }
  }

  const remove = async (n) => {
    if (!confirm(`Delete "${n}"?`)) return
    await api.delete(`/positions/${encodeURIComponent(n)}`)
    fetchData()
  }

  return (
    <div>
      <div className="flex items-center justify-between mb-6">
        <h1 className="text-2xl font-bold text-gray-800">Positions</h1>
        <button onClick={() => { setEdit(null); setForm({ PosName: '', RequiredQualification: '' }); setErr(''); setOpen(true) }} className="bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700 text-sm font-medium">+ Add Position</button>
      </div>
      <div className="bg-white rounded-xl shadow-sm border border-gray-200 overflow-hidden">
        <table className="w-full text-sm">
          <thead>
            <tr className="bg-gray-50 text-gray-600">
              <th className="text-left px-6 py-3 font-medium">Position Name</th>
              <th className="text-left px-6 py-3 font-medium">Required Qualification</th>
              <th className="text-right px-6 py-3 font-medium">Actions</th>
            </tr>
          </thead>
          <tbody>
            {list.length === 0 ? (
              <tr><td colSpan={3} className="text-center py-8 text-gray-400">No positions yet</td></tr>
            ) : list.map((p) => (
              <tr key={p.PosName} className="border-t border-gray-100 hover:bg-gray-50">
                <td className="px-6 py-3 text-gray-800">{p.PosName}</td>
                <td className="px-6 py-3 text-gray-600">{p.RequiredQualification || '-'}</td>
                <td className="px-6 py-3 text-right">
                  <button onClick={() => { setEdit(p); setForm({ PosName: p.PosName, RequiredQualification: p.RequiredQualification || '' }); setErr(''); setOpen(true) }} className="text-blue-600 hover:underline mr-3">Edit</button>
                  <button onClick={() => remove(p.PosName)} className="text-red-500 hover:underline">Delete</button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      {open && (
        <div className="fixed inset-0 bg-black/40 flex items-center justify-center z-50">
          <div className="bg-white rounded-xl shadow-lg p-6 w-full max-w-md">
            <h2 className="text-lg font-bold text-gray-800 mb-4">{edit ? 'Edit' : 'Add'} Position</h2>
            {err && <div className="bg-red-50 text-red-600 text-sm p-3 rounded-lg mb-4">{err}</div>}
            <form onSubmit={submit} className="space-y-4">
              <input type="text" value={form.PosName} onChange={(e) => setForm({ ...form, PosName: e.target.value })} className={inputClass} placeholder="Position name" required />
              <input type="text" value={form.RequiredQualification} onChange={(e) => setForm({ ...form, RequiredQualification: e.target.value })} className={inputClass} placeholder="Required qualification" />
              <div className="flex justify-end gap-3">
                <button type="button" onClick={() => setOpen(false)} className="px-4 py-2 text-sm text-gray-600 hover:bg-gray-100 rounded-lg">Cancel</button>
                <button type="submit" className="px-4 py-2 text-sm bg-blue-600 text-white rounded-lg hover:bg-blue-700">{edit ? 'Update' : 'Create'}</button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  )
}
