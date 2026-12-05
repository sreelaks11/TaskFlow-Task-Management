
import React, { useEffect, useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { createTaskAPI, getEmployeesAPI } from '../../service/apiService'
import { ArrowLeft, PlusCircle } from 'lucide-react'

export default function CreateTask() {
  const navigate = useNavigate()
  const [employees, setEmployees] = useState([])
  const [form, setForm] = useState({
    title: '',
    description: '',
    priority: 'Medium',
    assignedTo: ''
  })
  const [loading, setLoading] = useState(false)

  useEffect(() => {
    getEmployeesAPI()
      .then(res => setEmployees(res.data.employees || res.data))
      .catch(err => console.log(err))
  }, [])

  const handleSubmit = async (e) => {
    e.preventDefault()

    if (!form.title.trim() || !form.description.trim() || !form.assignedTo) {
      alert('Please fill all fields')
      return
    }

    try {
      setLoading(true)
      await createTaskAPI(form)
      alert('Task created successfully!')
      navigate('/admin/tasks')
    } catch (error) {
      alert(error.response?.data?.message || 'Unable to create task')
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="min-h-screen bg-slate-50">
      <nav className="flex items-center justify-between bg-white px-6 py-4 shadow-sm">
        <Link to="/admin" className="text-2xl font-bold text-indigo-600">TaskFlow</Link>
        <Link to="/admin/tasks" className="text-slate-600 hover:text-indigo-600">All Tasks</Link>
      </nav>

      <main className="mx-auto max-w-3xl px-6 py-10">
        <Link to="/admin" className="mb-6 inline-flex items-center gap-2 text-sm text-indigo-600">
          <ArrowLeft size={16} /> Back to Dashboard
        </Link>

        <div className="rounded-2xl bg-white p-8 shadow-sm">
          <div className="mb-7 flex items-center gap-3">
            <div className="rounded-xl bg-indigo-100 p-3 text-indigo-600">
              <PlusCircle size={25} />
            </div>
            <div>
              <h1 className="text-2xl font-bold text-slate-800">Create New Task</h1>
              <p className="text-sm text-slate-500">Assign a task to an employee.</p>
            </div>
          </div>

          <form onSubmit={handleSubmit} className="space-y-5">
            <div>
              <label className="mb-2 block text-sm font-medium text-slate-700">Task Title</label>
              <input required value={form.title}
                onChange={e => setForm({ ...form, title: e.target.value })}
                placeholder="Enter task title"
                className="w-full rounded-xl border border-slate-200 px-4 py-3 outline-none focus:border-indigo-500" />
            </div>

            <div>
              <label className="mb-2 block text-sm font-medium text-slate-700">Description</label>
              <textarea required rows="4" value={form.description}
                onChange={e => setForm({ ...form, description: e.target.value })}
                placeholder="Describe the task..."
                className="w-full rounded-xl border border-slate-200 px-4 py-3 outline-none focus:border-indigo-500" />
            </div>

            <div className="grid gap-5 sm:grid-cols-2">
              <div>
                <label className="mb-2 block text-sm font-medium text-slate-700">Priority</label>
                <select value={form.priority}
                  onChange={e => setForm({ ...form, priority: e.target.value })}
                  className="w-full rounded-xl border border-slate-200 px-4 py-3">
                  <option>Low</option>
                  <option>Medium</option>
                  <option>High</option>
                </select>
              </div>

              <div>
                <label className="mb-2 block text-sm font-medium text-slate-700">Assign Employee</label>
                <select required value={form.assignedTo}
                  onChange={e => setForm({ ...form, assignedTo: e.target.value })}
                  className="w-full rounded-xl border border-slate-200 px-4 py-3">
                  <option value="">Select employee</option>
                  {employees.map(employee => (
                    <option key={employee._id || employee.id} value={employee._id || employee.id}>
                      {employee.name} ({employee.email})
                    </option>
                  ))}
                </select>
              </div>
            </div>

            <button disabled={loading} type="submit"
              className="w-full rounded-xl bg-indigo-600 py-3 font-semibold text-white hover:bg-indigo-700 disabled:opacity-60">
              {loading ? 'Creating...' : 'Create Task'}
            </button>
          </form>
        </div>
      </main>
    </div>
  )
}
