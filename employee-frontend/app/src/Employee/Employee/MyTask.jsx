
import React, { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import { getTasksAPI, updateTaskAPI } from '../../service/apiService'
import { ArrowLeft, ClipboardList } from 'lucide-react'

export default function MyTask() {
  const [tasks, setTasks] = useState([])
  const [filter, setFilter] = useState('All')
  const [loading, setLoading] = useState(true)

  const fetchTasks = async () => {
    try {
      setLoading(true)
      const res = await getTasksAPI(filter === 'All' ? '' : filter)
      setTasks(res.data.tasks || res.data)
    } catch (error) {
      console.log(error)
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => {
    fetchTasks()
  }, [filter])

  const changeStatus = async (id, status) => {
    try {
      await updateTaskAPI(id, { status })
      fetchTasks()
    } catch (error) {
      alert(error.response?.data?.message || 'Unable to update status')
    }
  }

  return (
    <div className="min-h-screen bg-slate-50">
      <nav className="flex items-center justify-between bg-white px-6 py-4 shadow-sm">
        <Link to="/employee" className="text-2xl font-bold text-indigo-600">TaskFlow</Link>
        <Link to="/employee" className="text-slate-600 hover:text-indigo-600">Dashboard</Link>
      </nav>

      <main className="mx-auto max-w-6xl px-6 py-10">
        <Link to="/employee" className="mb-5 inline-flex items-center gap-2 text-sm text-indigo-600">
          <ArrowLeft size={16} /> Back to Dashboard
        </Link>

        <div className="flex items-center gap-3">
          <div className="rounded-xl bg-indigo-100 p-3 text-indigo-600">
            <ClipboardList size={26} />
          </div>
          <div>
            <h1 className="text-3xl font-bold text-slate-800">My Tasks</h1>
            <p className="mt-1 text-slate-500">View and update your assigned tasks.</p>
          </div>
        </div>

        <div className="mt-7 flex flex-wrap gap-2">
          {['All', 'Pending', 'In Progress', 'Completed'].map(item => (
            <button key={item} onClick={() => setFilter(item)}
              className={`rounded-lg px-4 py-2 text-sm font-medium ${filter === item ? 'bg-indigo-600 text-white' : 'border border-slate-200 bg-white text-slate-600'}`}>
              {item}
            </button>
          ))}
        </div>

        {loading ? (
          <p className="mt-6 rounded-xl bg-white p-8 text-center text-slate-500">Loading tasks...</p>
        ) : tasks.length === 0 ? (
          <p className="mt-6 rounded-xl bg-white p-8 text-center text-slate-500">No tasks assigned yet.</p>
        ) : (
          <div className="mt-6 grid gap-5 md:grid-cols-2">
            {tasks.map(task => (
              <div key={task._id} className="rounded-2xl bg-white p-6 shadow-sm">
                <div className="flex items-start justify-between gap-3">
                  <h3 className="text-lg font-semibold text-slate-800">{task.title}</h3>
                  <span className="rounded-full bg-orange-50 px-3 py-1 text-xs font-semibold text-orange-600">{task.priority}</span>
                </div>
                <p className="mt-3 text-sm leading-6 text-slate-500">{task.description}</p>

                <div className="mt-5 flex flex-wrap items-center justify-between gap-3">
                  <span className="text-sm font-medium text-slate-600">Status</span>
                  <select value={task.status}
                    onChange={e => changeStatus(task._id, e.target.value)}
                    className="rounded-lg border border-slate-200 px-3 py-2 text-sm">
                    <option>Pending</option>
                    <option>In Progress</option>
                    <option>Completed</option>
                  </select>
                </div>

                <Link to={`/employee/task/${task._id}`} className="mt-5 inline-block text-sm font-semibold text-indigo-600 hover:text-indigo-800">
                  View Details →
                </Link>
              </div>
            ))}
          </div>
        )}
      </main>
    </div>
  )
}
