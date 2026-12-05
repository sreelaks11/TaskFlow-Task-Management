
import React, { useEffect, useState } from 'react'
import { Link, useParams } from 'react-router-dom'
import { getTasksAPI, updateTaskAPI } from '../../service/apiService'
import { ArrowLeft, ClipboardList, CalendarDays, User } from 'lucide-react'

export default function TaskDetails() {
  const { id } = useParams()
  const [task, setTask] = useState(null)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    const fetchTask = async () => {
      try {
        const res = await getTasksAPI()
        const allTasks = res.data.tasks || res.data
        setTask(allTasks.find(item => item._id === id))
      } catch (error) {
        console.log(error)
      } finally {
        setLoading(false)
      }
    }
    fetchTask()
  }, [id])

  const changeStatus = async (status) => {
    try {
      await updateTaskAPI(id, { status })
      setTask(prev => ({ ...prev, status }))
    } catch (error) {
      alert(error.response?.data?.message || 'Unable to update task')
    }
  }

  if (loading) {
    return <div className="p-10 text-center text-slate-500">Loading task...</div>
  }

  if (!task) {
    return (
      <div className="min-h-screen bg-slate-50 p-10 text-center">
        <p className="text-lg font-semibold text-slate-700">Task not found.</p>
        <Link to="/employee/tasks" className="mt-4 inline-block text-indigo-600">Back to My Tasks</Link>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-slate-50">
      <nav className="flex items-center justify-between bg-white px-6 py-4 shadow-sm">
        <Link to="/employee" className="text-2xl font-bold text-indigo-600">TaskFlow</Link>
        <Link to="/employee/tasks" className="text-slate-600 hover:text-indigo-600">My Tasks</Link>
      </nav>

      <main className="mx-auto max-w-3xl px-6 py-10">
        <Link to="/employee/tasks" className="mb-6 inline-flex items-center gap-2 text-sm text-indigo-600">
          <ArrowLeft size={16} /> Back to My Tasks
        </Link>

        <div className="rounded-2xl bg-white p-8 shadow-sm">
          <div className="flex items-center gap-3">
            <div className="rounded-xl bg-indigo-100 p-3 text-indigo-600">
              <ClipboardList size={26} />
            </div>
            <div>
              <p className="text-sm text-slate-500">Task Details</p>
              <h1 className="text-2xl font-bold text-slate-800">{task.title}</h1>
            </div>
          </div>

          <div className="mt-7">
            <h2 className="font-semibold text-slate-700">Description</h2>
            <p className="mt-2 leading-7 text-slate-600">{task.description}</p>
          </div>

          <div className="mt-7 grid gap-5 sm:grid-cols-2">
            <div className="rounded-xl bg-slate-50 p-4">
              <p className="text-sm text-slate-500">Priority</p>
              <p className="mt-2 font-semibold text-slate-800">{task.priority}</p>
            </div>
            <div className="rounded-xl bg-slate-50 p-4">
              <p className="text-sm text-slate-500">Status</p>
              <p className="mt-2 font-semibold text-slate-800">{task.status}</p>
            </div>
            <div className="rounded-xl bg-slate-50 p-4">
              <p className="flex items-center gap-2 text-sm text-slate-500"><User size={15} /> Assigned To</p>
              <p className="mt-2 font-semibold text-slate-800">{task.assignedTo?.name || 'You'}</p>
            </div>
            <div className="rounded-xl bg-slate-50 p-4">
              <p className="flex items-center gap-2 text-sm text-slate-500"><CalendarDays size={15} /> Created</p>
              <p className="mt-2 font-semibold text-slate-800">
                {task.createdAt ? new Date(task.createdAt).toLocaleDateString() : 'N/A'}
              </p>
            </div>
          </div>

          <div className="mt-8">
            <label className="mb-2 block text-sm font-semibold text-slate-700">Update Task Status</label>
            <select value={task.status} onChange={e => changeStatus(e.target.value)}
              className="w-full rounded-xl border border-slate-200 px-4 py-3 outline-none focus:border-indigo-500">
              <option>Pending</option>
              <option>In Progress</option>
              <option>Completed</option>
            </select>
          </div>
        </div>
      </main>
    </div>
  )
}
