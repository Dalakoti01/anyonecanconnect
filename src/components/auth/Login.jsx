'use client'

import { useState } from 'react'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { Button } from '@/components/ui/button'
import { Eye, EyeOff, Loader2 } from 'lucide-react'
import { useDispatch } from 'react-redux'
import { setUser } from '@/redux/authSlice'
import { useRouter } from 'next/navigation'
import toast from 'react-hot-toast'
import Link from 'next/link'
import axios from 'axios'
import { signIn } from "next-auth/react";
import { FcGoogle } from "react-icons/fc";

const Login = () => {
  const dispatch = useDispatch()
  const router = useRouter()

  const [loading, setLoading] = useState(false)
  const [input, setInput] = useState({
    identifier: '',
    password: '',
    role: 'freelancer', // ✅ default role
  })

  const [showPassword, setShowPassword] = useState(false)

  const changeEventHandler = (e) => {
    setInput({ ...input, [e.target.name]: e.target.value })
  }

  const submitHandler = async (e) => {
    e.preventDefault()

    const identifier = input.identifier.trim()
    const password = input.password.trim()
    const role = input.role

    // ✅ Frontend validation
    if (!identifier) {
      toast.error('Email or Username is required')
      return
    }

    if (!password) {
      toast.error('Password is required')
      return
    }

    if (!role) {
      toast.error('Please select a role')
      return
    }

    try {
      setLoading(true)

      const res = await axios.post(
        '/api/user/login',
        {
          identifier,
          password,
          role, // ✅ sending role to backend
        },
        {
          headers: { 'Content-Type': 'application/json' },
          withCredentials: true,
        }
      )

      if (res.data.success) {
        dispatch(setUser(res.data.user))
        toast.success(res.data.message)

        const userRole = res.data.user?.role

        if (userRole === 'freelancer') {
          router.replace('/freelancer/freelancersHome')
        } else if (userRole === 'client') {
          router.replace('/client/dashboard')
        } else if (userRole === 'admin') {
          router.replace('/adminPanel')
        } else {
          router.replace('/')
        }

        router.refresh()
      }

    } catch (err) {
      toast.error(err?.response?.data?.message || 'Login failed')
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="flex justify-center items-center w-screen h-screen bg-slate-300">
      <div className="flex px-12 py-12 shadow-xl rounded-xl flex-col gap-14 max-w-xl border-2 bg-white">
        <form onSubmit={submitHandler}>
          <h1 className="font-bold text-xl mb-5 text-black">Account Login</h1>

          <div className="flex flex-col text-black gap-5">

            {/* Email / Username */}
            <div className='flex flex-col gap-2'>
              <Label>Email Or Username</Label>
              <Input
                type="text"
                placeholder="Enter Your Email or Username"
                name="identifier"
                value={input.identifier}
                onChange={changeEventHandler}
              />
            </div>

            {/* Password */}
            <div className='flex flex-col gap-2'>
              <Label>Password</Label>
              <div className="relative">
                <Input
                  type={showPassword ? 'text' : 'password'}
                  placeholder="Enter Your Password"
                  name="password"
                  value={input.password}
                  onChange={changeEventHandler}
                  className="pr-10"
                />
                <span
                  className="absolute right-3 top-1/2 -translate-y-1/2 cursor-pointer text-gray-500"
                  onClick={() => setShowPassword(!showPassword)}
                >
                  {showPassword ? <EyeOff size={20} /> : <Eye size={20} />}
                </span>
              </div>
            </div>

            {/* ✅ NEW ROLE SELECT FIELD */}
            <div className='flex flex-col gap-2'>
              <Label>Select Role</Label>
              <select
                name="role"
                value={input.role}
                onChange={changeEventHandler}
                className="border rounded-md px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
              >
                <option value="freelancer">Freelancer</option>
                <option value="client">Client</option>
              </select>
            </div>

            {/* Links */}
            <div className="flex justify-between gap-12">
              <Link href="/signup" className="text-sm cursor-pointer">
                Don't Have An Account?
              </Link>
              <p
                onClick={() => router.push('/forget-password')}
                className="text-sm cursor-pointer"
              >
                Forget Password?
              </p>
            </div>
          </div>

          {/* Buttons */}
          <div className="flex flex-col gap-5 mt-5">
            <Button
              className="bg-white cursor-pointer text-black shadow-md hover:bg-blue-500 hover:text-white text-xl py-5"
              type="submit"
              variant="outline"
              disabled={loading}
            >
              {loading ? (
                <>
                  <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                  Please Wait
                </>
              ) : (
                'Login'
              )}
            </Button>

            <Button
              onClick={() => signIn("google", { callbackUrl: "/processing" })}
              className="bg-white text-black cursor-pointer border py-5 text-xl flex items-center justify-center gap-3 hover:bg-gray-100"
              type="button"
            >
              <FcGoogle size={24} />
              Sign in with Google
            </Button>
          </div>
        </form>
      </div>
    </div>
  )
}

export default Login
