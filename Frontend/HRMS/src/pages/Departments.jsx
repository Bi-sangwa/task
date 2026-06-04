import { useState, useEffect } from 'react'
import api from '../api/axios'

const inputClass = "w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"

export default function Departments() {
  const [list, setList] = useState([])
  const [open, setOpen] = useState(false)
  const [edit, setEdit] = useState(null)
  const [name, setName] = useState('')
  const [err, setErr] = useState('')

  useEffect(() => { fetchData() }, [])

  const fetchData = async () => {
    const r = await api.get('/departments')
    setList(r.data)
  }

  const submit = async (e) => {
    e.preventDefault()
    setErr('')
    try {
      edit
        ? await api.put(`/departments/${encodeURIComponent(edit.DepartName)}`, { DepartName: name })
        : await api.post('/departments', { DepartName: name })
      setOpen(false)
      fetchData()
    } catch (e) {
      setErr(e.response?.data?.error || 'Error')
    }
  }

  const remove = async (n) => {
    if (!confirm(`Delete "${n}"?`)) return
    await api.delete(`/departments/${encodeURIComponent(n)}`)
    fetchData()
  }

  return (
    <div>
      <div className="flex items-center justify-between mb-6">
        <h1 className="text-2xl font-bold text-gray-800">Departments</h1>
        <button onClick={() => { setEdit(null); setName(''); setErr(''); setOpen(true) }} className="bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700 text-sm font-medium">+ Add Department</button>
      </div>
      <div className="bg-white rounded-xl shadow-sm border border-gray-200 overflow-hidden">
        <table className="w-full text-sm">
          <thead>
            <tr className="bg-gray-50 text-gray-600">
              <th className="text-left px-6 py-3 font-medium">Department Name</th>
              <th className="text-right px-6 py-3 font-medium">Actions</th>
            </tr>
          </thead>
          <tbody>
            {list.length === 0 ? (
              <tr><td colSpan={2} className="text-center py-8 text-gray-400">No departments yet</td></tr>
            ) : list.map((d) => (
              <tr key={d.DepartName} className="border-t border-gray-100 hover:bg-gray-50">
                <td className="px-6 py-3 text-gray-800">{d.DepartName}</td>
                <td className="px-6 py-3 text-right">
                  <button onClick={() => { setEdit(d); setName(d.DepartName); setErr(''); setOpen(true) }} className="text-blue-600 hover:underline mr-3">Edit</button>
                  <button onClick={() => remove(d.DepartName)} className="text-red-500 hover:underline">Delete</button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      {open && (
        <div className="fixed inset-0 bg-black/40 flex items-center justify-center z-50">
          <div className="bg-white rounded-xl shadow-lg p-6 w-full max-w-md">
            <h2 className="text-lg font-bold text-gray-800 mb-4">{edit ? 'Edit' : 'Add'} Department</h2>
            {err && <div className="bg-red-50 text-red-600 text-sm p-3 rounded-lg mb-4">{err}</div>}
            <form onSubmit={submit} className="space-y-4">
              <input type="text" value={name} onChange={(e) => setName(e.target.value)} className={inputClass} placeholder="Department name" required />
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
