
import React, { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import { getEmployeesAPI } from '../../service/apiService'
import { ArrowLeft, Users, Mail } from 'lucide-react'

export default function Employee() {
  const [employees, setEmployees] = useState([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    const fetchEmployees = async () => {
      try {
        const res = await getEmployeesAPI()
        setEmployees(res.data.employees || res.data)
      } catch (error) {
        console.log(error)
      } finally {
        setLoading(false)
      }
    }
    fetchEmployees()
  }, [])

  return (
    <div className="min-h-screen bg-slate-50">
      <nav className="flex items-center justify-between bg-white px-6 py-4 shadow-sm">
        <Link to="/admin" className="text-2xl font-bold text-indigo-600">TaskFlow</Link>
        <div className="flex gap-5 text-sm font-medium">
          <Link to="/admin">Dashboard</Link>
          <Link to="/admin/tasks">All Tasks</Link>
          <Link to="/admin/create-task">Create Task</Link>
        </div>
      </nav>

      <main className="mx-auto max-w-7xl px-6 py-10">
        <Link to="/admin" className="mb-5 inline-flex items-center gap-2 text-sm text-indigo-600">
          <ArrowLeft size={16} /> Back to Dashboard
        </Link>

        <div className="mb-8 flex items-center gap-3">
          <div className="rounded-xl bg-indigo-100 p-3 text-indigo-600">
            <Users size={26} />
          </div>
          <div>
            <h1 className="text-3xl font-bold text-slate-800">Employees</h1>
            <p className="mt-1 text-slate-500">View all registered employees.</p>
          </div>
        </div>

        {loading ? (
          <p className="rounded-xl bg-white p-8 text-center text-slate-500">Loading employees...</p>
        ) : employees.length === 0 ? (
          <div className="rounded-xl bg-white p-10 text-center text-slate-500">
            No employees registered yet.
          </div>
        ) : (
          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {employees.map(employee => (
              <div key={employee._id || employee.id} className="rounded-2xl bg-white p-6 shadow-sm">
                <div className="flex h-12 w-12 items-center justify-center rounded-full bg-indigo-100 text-lg font-bold text-indigo-600">
                  {employee.name?.charAt(0)?.toUpperCase()}
                </div>
                <h3 className="mt-4 text-lg font-semibold text-slate-800">{employee.name}</h3>
                <p className="mt-2 flex items-center gap-2 text-sm text-slate-500">
                  <Mail size={16} /> {employee.email}
                </p>
                <span className="mt-4 inline-block rounded-full bg-green-50 px-3 py-1 text-xs font-medium text-green-700">
                  Employee
                </span>
              </div>
            ))}
          </div>
        )}
      </main>
    </div>
  )
}
