
import React, { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { registerAPI } from '../service/apiService'
import { Eye, EyeOff, CheckCircle } from 'lucide-react'

export default function Register() {
    const navigate = useNavigate()

    const [form, setForm] = useState({
        name: '',
        email: '',
        password: ''
    })

    const [showPassword, setShowPassword] = useState(false)
    const [loading, setLoading] = useState(false)

    const handleSubmit = async (e) => {
        e.preventDefault()

        if (!form.name.trim() || !form.email.trim() || !form.password) {
            alert('Please fill all fields')
            return
        }

        if (form.password.length < 6) {
            alert('Password must contain at least 6 characters')
            return
        }

        try {
            setLoading(true)
            await registerAPI(form)
            alert('Registration successful! Please login.')
            navigate('/login')
        } catch (error) {
            alert(error.response?.data?.message || 'Registration failed')
        } finally {
            setLoading(false)
        }
    }

    return (
        <div className="min-h-screen w-full bg-gradient-to-br from-sky-400 via-blue-500 to-indigo-500 flex items-center justify-center p-3 sm:p-5">

            <div className="w-full max-w-[1210px] min-h-[760px] grid md:grid-cols-2 bg-white rounded-[30px] overflow-hidden shadow-2xl">

                {/* LEFT PANEL */}
                <section className="hidden md:flex flex-col items-center justify-center text-white text-center px-10 lg:px-16 py-12 bg-gradient-to-br from-blue-400 via-blue-500 to-indigo-500">

                    {/* LOGO */}
                    <div className="mb-10">
                        <h1 className="text-4xl lg:text-5xl font-extrabold tracking-tight">
                            TaskFlow.
                        </h1>

                        <p className="text-lg mt-3 text-white">
                            Smart Employee Task Management
                        </p>
                    </div>

                    {/* ILLUSTRATION */}
                    <div className="w-full max-w-[420px] h-[330px] bg-white rounded-2xl flex items-center justify-center p-5 mb-10 shadow-lg">

                        <img
                            src="https://www.allen.ac.in/apps2627/assets/images/reset-password.jpg"
                            alt="Register illustration"
                            className="w-full h-full object-contain"
                        />

                    </div>

                    {/* BOTTOM CONTENT */}
                    <div>
                        <h2 className="text-3xl font-bold mb-4">
                            Join your team.
                        </h2>

                        <p className="text-lg text-blue-50 leading-relaxed max-w-md">
                            Create your account and stay connected with your assigned tasks.
                        </p>
                    </div>

                    <p className="text-sm text-blue-100 mt-10">
                        Employee Task Management
                    </p>

                </section>

                {/* RIGHT PANEL */}
                <section className="flex items-center justify-center bg-white px-6 sm:px-10 lg:px-16 py-12">

                    <div className="w-full max-w-[455px]">

                        {/* MOBILE LOGO */}
                        <div className="md:hidden mb-9">
                            <h1 className="text-3xl font-extrabold text-blue-600">
                                TaskFlow.
                            </h1>

                            <p className="text-slate-500 mt-2">
                                Smart Employee Task Management
                            </p>
                        </div>

                        {/* HEADING */}
                        <div className="mb-9">

                            <p className="text-sm font-bold tracking-widest text-blue-600 mb-3">
                                GET STARTED
                            </p>

                            <h2 className="text-3xl lg:text-4xl font-bold text-slate-900">
                                Create Account
                            </h2>

                            <p className="text-slate-500 text-base mt-3">
                                Register as an employee to get started.
                            </p>

                        </div>

                        {/* REGISTER FORM */}
                        <form onSubmit={handleSubmit} className="space-y-6">

                            {/* NAME */}
                            <div>
                                <label className="block text-sm font-semibold text-slate-800 mb-3">
                                    Full Name
                                </label>

                                <input
                                    required
                                    type="text"
                                    value={form.name}
                                    onChange={e => setForm({ ...form, name: e.target.value })}
                                    placeholder="Enter your name"
                                    className="w-full h-[59px] px-5 border border-slate-200 rounded-2xl bg-slate-50 text-slate-800 outline-none focus:bg-white focus:border-blue-500 focus:ring-4 focus:ring-blue-100 transition"
                                />
                            </div>

                            {/* EMAIL */}
                            <div>
                                <label className="block text-sm font-semibold text-slate-800 mb-3">
                                    Email Address
                                </label>

                                <input
                                    required
                                    type="email"
                                    value={form.email}
                                    onChange={e => setForm({ ...form, email: e.target.value })}
                                    placeholder="you@example.com"
                                    className="w-full h-[59px] px-5 border border-slate-200 rounded-2xl bg-slate-50 text-slate-800 outline-none focus:bg-white focus:border-blue-500 focus:ring-4 focus:ring-blue-100 transition"
                                />
                            </div>

                            {/* PASSWORD */}
                            <div>
                                <label className="block text-sm font-semibold text-slate-800 mb-3">
                                    Password
                                </label>

                                <div className="relative">
                                    <input
                                        required
                                        type={showPassword ? 'text' : 'password'}
                                        value={form.password}
                                        onChange={e => setForm({ ...form, password: e.target.value })}
                                        placeholder="Minimum 6 characters"
                                        className="w-full h-[59px] px-5 pr-14 border border-slate-200 rounded-2xl bg-slate-50 text-slate-800 outline-none focus:bg-white focus:border-blue-500 focus:ring-4 focus:ring-blue-100 transition"
                                    />

                                    <button
                                        type="button"
                                        onClick={() => setShowPassword(!showPassword)}
                                        className="absolute right-5 top-1/2 -translate-y-1/2 text-blue-600 hover:text-indigo-700"
                                    >
                                        {showPassword ? <EyeOff size={20} /> : <Eye size={20} />}
                                    </button>
                                </div>
                            </div>

                            {/* REGISTER BUTTON */}
                            <button
                                disabled={loading}
                                type="submit"
                                className="w-full h-[57px] bg-gradient-to-r from-blue-500 to-indigo-500 hover:from-blue-600 hover:to-indigo-600 text-white font-bold rounded-2xl shadow-lg shadow-blue-200 transition duration-300 disabled:opacity-60"
                            >
                                {loading ? 'Creating account...' : 'Create Account →'}
                            </button>

                        </form>

                        {/* LOGIN LINK */}
                        <p className="mt-9 text-center text-sm text-slate-500">
                            Already have an account?{' '}
                            <Link
                                to="/login"
                                className="font-bold text-blue-600 hover:text-indigo-700 hover:underline"
                            >
                                Sign in
                            </Link>
                        </p>

                    </div>
                </section>

            </div>
        </div>
    )
}
