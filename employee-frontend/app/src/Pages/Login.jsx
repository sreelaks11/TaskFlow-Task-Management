
import React, { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { loginAPI } from '../service/apiService'
import { Eye, EyeOff, CheckCircle } from 'lucide-react'

const Login = () => {
    const navigate = useNavigate()

    const [data, setData] = useState({
        email: '',
        password: ''
    })

    const [showPassword, setShowPassword] = useState(false)
    const [loading, setLoading] = useState(false)
    const [error, setError] = useState('')

    const handleChange = (e) => {
        setData({ ...data, [e.target.name]: e.target.value })
    }

    const handleSubmit = async (e) => {
        e.preventDefault()
        setError('')

        if (!data.email || !data.password) {
            return setError('Please fill all fields')
        }

        try {
            setLoading(true)

            const res = await loginAPI(data)
            console.log('LOGIN USER:', res.data.user)

            sessionStorage.setItem('usertoken', res.data.token)
            sessionStorage.setItem('user', JSON.stringify(res.data.user))

            if (res.data.user.role === 'admin') {
                navigate('/admin')
            } else {
                navigate('/employee')
            }

        } catch (err) {
            setError(err.response?.data?.message || 'Login failed')
        } finally {
            setLoading(false)
        }
    }

    return (
        <div className="min-h-screen w-full bg-gradient-to-br from-sky-400 via-blue-500 to-indigo-500 flex items-center justify-center p-3 sm:p-5">

            <div className="w-full max-w-[1210px] min-h-[760px] grid md:grid-cols-2 bg-white rounded-[30px] overflow-hidden shadow-2xl">

                {/* LEFT PANEL */}
                <section className="hidden md:flex flex-col items-center justify-center text-white text-center px-10 lg:px-16 py-10 bg-gradient-to-br from-indigo-600 via-blue-600 to-sky-500">

                    {/* LOGO */}
                    <div className="mb-7">
                        <h1 className="text-4xl lg:text-5xl font-extrabold tracking-tight">
                            TaskFlow.
                        </h1>

                        {/* <p className="text-lg mt-3 text-blue-50">
                            Smart Employee Task Management
                        </p> */}
                    </div>

                    {/* ILLUSTRATION */}
                    <div className="w-full max-w-[400px] h-[250px] bg-white rounded-2xl p-4 mb-6 shadow-lg flex items-center justify-center">
                        <img
src="https://www.allen.ac.in/apps2627/assets/images/reset-password.jpg"                            alt="Login Security Illustration"
                            className="w-full h-full object-contain"
                        />
                    </div>

                    {/* MAIN CONTENT */}
                    <div className="w-full max-w-[455px] py-2">

                        <h2 className="text-4xl lg:text-5xl font-bold leading-tight mb-5">
                            Manage work.
                            <br />
                            Achieve more.
                        </h2>

                        <p className="text-lg text-blue-50 leading-relaxed mb-7">
                            Organize tasks, collaborate with your team and track your progress in one place.
                        </p>

                        <div className="space-y-4 text-left max-w-sm mx-auto">

                            {[
                                'Easy task management',
                                'Real-time task tracking',
                                'Better team productivity'
                            ].map((item, index) => (
                                <div key={index} className="flex items-center gap-4">
                                    <CheckCircle size={23} className="shrink-0" />
                                    <span className="text-base lg:text-lg">{item}</span>
                                </div>
                            ))}

                        </div>
                    </div>

                    {/* FOOTER */}
                    <p className="text-sm text-blue-100 mt-7">
                        © 2026 TaskFlow. All rights reserved.
                    </p>

                </section>

                {/* RIGHT PANEL */}
                <section className="flex items-center justify-center bg-white px-6 sm:px-10 lg:px-16 py-12">

                    <div className="w-full max-w-[455px]">

                        {/* MOBILE LOGO */}
                        <div className="md:hidden mb-10">
                            <h1 className="text-3xl font-extrabold text-indigo-600">
                                TaskFlow.
                            </h1>

                            <p className="text-slate-500 mt-2">
                                Smart Employee Task Management
                            </p>
                        </div>

                        {/* HEADING */}
                        <div className="mb-10">

                            <p className="text-sm font-bold tracking-widest text-indigo-600 mb-3">
                                WELCOME BACK
                            </p>

                            <h2 className="text-3xl lg:text-4xl font-bold text-slate-900 leading-tight">
                                Sign in to your account
                            </h2>

                            <p className="text-slate-500 text-base mt-3">
                                Enter your details to continue.
                            </p>

                        </div>

                        {/* ERROR */}
                        {error && (
                            <div className="bg-red-50 border border-red-200 text-red-600 px-4 py-3 rounded-xl mb-6 text-sm">
                                {error}
                            </div>
                        )}

                        {/* LOGIN FORM */}
                        <form onSubmit={handleSubmit} className="space-y-7">

                            {/* EMAIL */}
                            <div>

                                <label className="block text-sm font-semibold text-slate-800 mb-3">
                                    Email Address
                                </label>

                                <input
                                    type="email"
                                    name="email"
                                    value={data.email}
                                    onChange={handleChange}
                                    placeholder="Enter your email"
                                    className="w-full h-[59px] px-5 border border-slate-200 rounded-2xl bg-slate-50 text-slate-800 outline-none focus:bg-white focus:border-indigo-500 focus:ring-4 focus:ring-indigo-100 transition"
                                />

                            </div>

                            {/* PASSWORD */}
                            <div>

                                <label className="block text-sm font-semibold text-slate-800 mb-3">
                                    Password
                                </label>

                                <div className="relative">

                                    <input
                                        type={showPassword ? 'text' : 'password'}
                                        name="password"
                                        value={data.password}
                                        onChange={handleChange}
                                        placeholder="Enter your password"
                                        className="w-full h-[59px] px-5 pr-14 border border-slate-200 rounded-2xl bg-slate-50 text-slate-800 outline-none focus:bg-white focus:border-indigo-500 focus:ring-4 focus:ring-indigo-100 transition"
                                    />

                                    <button
                                        type="button"
                                        onClick={() => setShowPassword(!showPassword)}
                                        className="absolute right-5 top-1/2 -translate-y-1/2 text-slate-400 hover:text-indigo-600"
                                    >
                                        {showPassword ? <EyeOff size={20} /> : <Eye size={20} />}
                                    </button>

                                </div>
                            </div>

                            {/* LOGIN BUTTON */}
                            <button
                                type="submit"
                                disabled={loading}
                                className="w-full h-[57px] bg-gradient-to-r from-indigo-600 to-blue-600 hover:from-indigo-700 hover:to-blue-700 text-white font-bold text-base rounded-2xl shadow-lg shadow-indigo-200 transition duration-300 disabled:opacity-60"
                            >
                                {loading ? 'Signing in...' : 'Sign In'}
                            </button>

                        </form>

                        {/* REGISTER */}
                        <p className="text-center text-sm text-slate-500 mt-10">

                            Don't have an account?{' '}

                            <Link
                                to="/register"
                                className="text-indigo-600 font-bold hover:text-blue-700 hover:underline"
                            >
                                Create account
                            </Link>

                        </p>

                    </div>
                </section>

            </div>
        </div>
    )
}

export default Login
