
import React, { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import { getTasksAPI, updateTaskAPI, deleteTaskAPI } from '../../service/apiService'
import { Trash2, ArrowLeft } from 'lucide-react'

export default function AllTask() {
  const [tasks, setTasks] = useState([])
  const [status, setStatus] = useState('All')
  const [loading, setLoading] = useState(true)

  const fetchTasks = async () => {
    try {
      setLoading(true)
      const res = await getTasksAPI(status === 'All' ? '' : status)
      setTasks(res.data.tasks || res.data)
    } catch (error) {
      console.log(error)
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => {
    fetchTasks()
  }, [status])

  const changeStatus = async (id, newStatus) => {
    try {
      await updateTaskAPI(id, { status: newStatus })
      fetchTasks()
    } catch (error) {
      alert(error.response?.data?.message || 'Unable to update task')
    }
  }

  const removeTask = async (id) => {
    if (!window.confirm('Are you sure you want to delete this task?')) return
    try {
      await deleteTaskAPI(id)
      fetchTasks()
    } catch (error) {
      alert(error.response?.data?.message || 'Unable to delete task')
    }
  }

  return (
    <div className="min-h-screen bg-slate-50">
      <nav className="flex items-center justify-between bg-white px-6 py-4 shadow-sm">
        <Link to="/admin" className="text-2xl font-bold text-indigo-600">TaskFlow</Link>
        <div className="flex gap-5 text-sm font-medium">
          <Link to="/admin">Dashboard</Link>
          <Link to="/admin/create-task">Create Task</Link>
          <Link to="/admin/employees">Employees</Link>
        </div>
      </nav>

      <main className="mx-auto max-w-7xl px-6 py-10">
        <Link to="/admin" className="mb-5 inline-flex items-center gap-2 text-sm text-indigo-600">
          <ArrowLeft size={16} /> Back to Dashboard
        </Link>

        <div className="flex flex-wrap items-center justify-between gap-4">
          <div>
            <h1 className="text-3xl font-bold text-slate-800">All Tasks</h1>
            <p className="mt-2 text-slate-500">View and manage employee tasks.</p>
          </div>
          <Link to="/admin/create-task" className="rounded-xl bg-indigo-600 px-5 py-3 text-white hover:bg-indigo-700">
            + Create Task
          </Link>
        </div>

        <div className="mt-7 flex flex-wrap gap-2">
          {['All', 'Pending', 'In Progress', 'Completed'].map(item => (
            <button key={item} onClick={() => setStatus(item)}
              className={`rounded-lg px-4 py-2 text-sm font-medium ${status === item ? 'bg-indigo-600 text-white' : 'bg-white text-slate-600 border border-slate-200'}`}>
              {item}
            </button>
          ))}
        </div>

        <div className="mt-6 overflow-hidden rounded-2xl bg-white shadow-sm">
          {loading ? (
            <p className="p-8 text-center text-slate-500">Loading tasks...</p>
          ) : tasks.length === 0 ? (
            <p className="p-8 text-center text-slate-500">No tasks found.</p>
          ) : (
            <div className="overflow-x-auto">
              <table className="w-full text-left">
                <thead className="bg-slate-100 text-sm text-slate-600">
                  <tr>
                    <th className="p-4">Task</th>
                    <th className="p-4">Employee</th>
                    <th className="p-4">Priority</th>
                    <th className="p-4">Status</th>
                    <th className="p-4">Action</th>
                  </tr>
                </thead>
                <tbody>
                  {tasks.map(task => (
                    <tr key={task._id} className="border-t border-slate-100">
                      <td className="p-4">
                        <p className="font-semibold text-slate-800">{task.title}</p>
                        <p className="mt-1 max-w-xs text-sm text-slate-500">{task.description}</p>
                      </td>
                      <td className="p-4 text-sm text-slate-600">{task.assignedTo?.name || 'Not assigned'}</td>
                      <td className="p-4">
                        <span className="rounded-full bg-orange-50 px-3 py-1 text-xs font-semibold text-orange-600">{task.priority}</span>
                      </td>
                      <td className="p-4">
                        <select value={task.status} onChange={e => changeStatus(task._id, e.target.value)}
                          className="rounded-lg border border-slate-200 p-2 text-sm">
                          <option>Pending</option>
                          <option>In Progress</option>
                          <option>Completed</option>
                        </select>
                      </td>
                      <td className="p-4">
                        <button onClick={() => removeTask(task._id)} className="rounded-lg p-2 text-red-500 hover:bg-red-50">
                          <Trash2 size={18} />
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </div>
      </main>
    </div>
  )
}
