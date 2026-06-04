import { useState, useEffect } from 'react'
import api from '../api/axios'

const inputClass = "w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
const statusColor = { Active: 'bg-green-100 text-green-700', Inactive: 'bg-yellow-100 text-yellow-700', Terminated: 'bg-red-100 text-red-700' }
const empty = { EmpID: '', EmpFirstName: '', EmpLastName: '', EmpGender: 'Male', EmpDateOfBirth: '', EmpEmail: '', EmpTelephone: '', EmpAddress: '', EmpHireDate: new Date().toISOString().split('T')[0], EmpStatus: 'Active', DepartName: '', PosName: '' }

const Modal = ({ show, title, err, children, onClose }) =>
  show ? (
    <div className="fixed inset-0 bg-black/40 flex items-center justify-center z-50">
      <div className="bg-white rounded-xl shadow-lg p-6 w-full max-w-2xl max-h-[90vh] overflow-y-auto">
        <h2 className="text-lg font-bold text-gray-800 mb-4">{title}</h2>
        {err && <div className="bg-red-50 text-red-600 text-sm p-3 rounded-lg mb-4">{err}</div>}
        {children}
      </div>
    </div>
  ) : null

export default function Employees() {
  const [list, setList] = useState([])
  const [deps, setDeps] = useState([])
  const [poss, setPoss] = useState([])
  const [open, setOpen] = useState(false)
  const [edit, setEdit] = useState(null)
  const [f, setF] = useState(empty)
  const [err, setErr] = useState('')

  useEffect(() => {
    fetchData()
    api.get('/departments').then((r) => setDeps(r.data))
    api.get('/positions').then((r) => setPoss(r.data))
  }, [])

  const fetchData = async () => {
    const r = await api.get('/employees')
    setList(r.data)
  }

  const submit = async (e) => {
    e.preventDefault()
    setErr('')
    try {
      edit ? await api.put(`/employees/${encodeURIComponent(edit.EmpID)}`, f) : await api.post('/employees', f)
      setOpen(false)
      fetchData()
    } catch (e) {
      setErr(e.response?.data?.error || 'Error')
    }
  }

  const remove = async (id) => {
    if (!confirm(`Delete "${id}"?`)) return
    await api.delete(`/employees/${encodeURIComponent(id)}`)
    fetchData()
  }

  return (
    <div>
      <div className="flex items-center justify-between mb-6">
        <h1 className="text-2xl font-bold text-gray-800">Employees</h1>
        <button onClick={() => { setEdit(null); setF(empty); setErr(''); setOpen(true) }} className="bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700 text-sm font-medium">+ Add Employee</button>
      </div>
      <div className="bg-white rounded-xl shadow-sm border border-gray-200 overflow-x-auto">
        <table className="w-full text-sm">
          <thead>
            <tr className="bg-gray-50 text-gray-600">
              {['ID', 'Name', 'Gender', 'Email', 'Department', 'Position', 'Status', ''].map((h) => (
                <th key={h} className={`px-4 py-3 font-medium ${h ? 'text-left' : 'text-right'}`}>{h}</th>
              ))}
            </tr>
          </thead>
          <tbody>
            {list.length === 0 ? (
              <tr><td colSpan={8} className="text-center py-8 text-gray-400">No employees yet</td></tr>
            ) : list.map((e) => (
              <tr key={e.EmpID} className="border-t border-gray-100 hover:bg-gray-50">
                <td className="px-4 py-3 text-gray-800 font-mono text-xs">{e.EmpID}</td>
                <td className="px-4 py-3 text-gray-800 whitespace-nowrap">{e.EmpFirstName} {e.EmpLastName}</td>
                <td className="px-4 py-3 text-gray-600">{e.EmpGender}</td>
                <td className="px-4 py-3 text-gray-600">{e.EmpEmail}</td>
                <td className="px-4 py-3 text-gray-600">{e.DepartName}</td>
                <td className="px-4 py-3 text-gray-600">{e.PosName}</td>
                <td className="px-4 py-3"><span className={`px-2 py-1 rounded-full text-xs font-medium ${statusColor[e.EmpStatus] || ''}`}>{e.EmpStatus}</span></td>
                <td className="px-4 py-3 text-right whitespace-nowrap">
                  <button onClick={() => { setEdit(e); setF({ ...e, EmpDateOfBirth: e.EmpDateOfBirth?.split('T')[0] || '', EmpHireDate: e.EmpHireDate?.split('T')[0] || '', EmpTelephone: e.EmpTelephone || '', EmpAddress: e.EmpAddress || '' }); setErr(''); setOpen(true) }} className="text-blue-600 hover:underline mr-3">Edit</button>
                  <button onClick={() => remove(e.EmpID)} className="text-red-500 hover:underline">Delete</button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <Modal show={open} title={`${edit ? 'Edit' : 'Add'} Employee`} err={err} onClose={() => setOpen(false)}>
        <form onSubmit={submit} className="space-y-4">
          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Employee ID</label>
              <input type="text" value={f.EmpID} onChange={(e) => setF({ ...f, EmpID: e.target.value })} className={inputClass} required disabled={!!edit} />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Email</label>
              <input type="email" value={f.EmpEmail} onChange={(e) => setF({ ...f, EmpEmail: e.target.value })} className={inputClass} required />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">First Name</label>
              <input type="text" value={f.EmpFirstName} onChange={(e) => setF({ ...f, EmpFirstName: e.target.value })} className={inputClass} required />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Last Name</label>
              <input type="text" value={f.EmpLastName} onChange={(e) => setF({ ...f, EmpLastName: e.target.value })} className={inputClass} required />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Gender</label>
              <select value={f.EmpGender} onChange={(e) => setF({ ...f, EmpGender: e.target.value })} className={`${inputClass} bg-white`}>
                <option>Male</option>
                <option>Female</option>
                <option>Other</option>
              </select>
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Date of Birth</label>
              <input type="date" value={f.EmpDateOfBirth} onChange={(e) => setF({ ...f, EmpDateOfBirth: e.target.value })} className={inputClass} required />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Telephone</label>
              <input type="text" value={f.EmpTelephone} onChange={(e) => setF({ ...f, EmpTelephone: e.target.value })} className={inputClass} />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Hire Date</label>
              <input type="date" value={f.EmpHireDate} onChange={(e) => setF({ ...f, EmpHireDate: e.target.value })} className={inputClass} required />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Department</label>
              <select value={f.DepartName} onChange={(e) => setF({ ...f, DepartName: e.target.value })} className={`${inputClass} bg-white`} required>
                <option value="">Select department</option>
                {deps.map((d) => <option key={d.DepartName} value={d.DepartName}>{d.DepartName}</option>)}
              </select>
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Position</label>
              <select value={f.PosName} onChange={(e) => setF({ ...f, PosName: e.target.value })} className={`${inputClass} bg-white`} required>
                <option value="">Select position</option>
                {poss.map((p) => <option key={p.PosName} value={p.PosName}>{p.PosName}</option>)}
              </select>
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Status</label>
              <select value={f.EmpStatus} onChange={(e) => setF({ ...f, EmpStatus: e.target.value })} className={`${inputClass} bg-white`}>
                <option>Active</option>
                <option>Inactive</option>
                <option>Terminated</option>
              </select>
            </div>
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Address</label>
            <textarea value={f.EmpAddress} onChange={(e) => setF({ ...f, EmpAddress: e.target.value })} className={inputClass} rows={2} />
          </div>
          <div className="flex justify-end gap-3 pt-2">
            <button type="button" onClick={() => setOpen(false)} className="px-4 py-2 text-sm text-gray-600 hover:bg-gray-100 rounded-lg">Cancel</button>
            <button type="submit" className="px-4 py-2 text-sm bg-blue-600 text-white rounded-lg hover:bg-blue-700">{edit ? 'Update' : 'Create'}</button>
          </div>
        </form>
      </Modal>
    </div>
  )
}
