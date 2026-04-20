'use client'

import { useState } from 'react'
import { Navbar } from '@/components/navbar'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import Link from 'next/link'
import { Eye, EyeOff, Check, X } from 'lucide-react'

export default function RegisterPage() {
  const [name, setName] = useState('')
  const [email, setEmail] = useState('')
  const [phone, setPhone] = useState('')
  const [password, setPassword] = useState('')
  const [confirmPassword, setConfirmPassword] = useState('')
  const [agreeTerms, setAgreeTerms] = useState(false)
  const [showPassword, setShowPassword] = useState(false)
  const [showConfirmPassword, setShowConfirmPassword] = useState(false)
  const [errors, setErrors] = useState<Record<string, string>>({})

  const getPasswordStrength = (pwd: string) => {
    if (!pwd) return 'none'
    if (pwd.length < 6) return 'weak'
    if (pwd.length < 10) return 'sedang'
    return 'kuat'
  }

  const passwordStrength = getPasswordStrength(password)

  const getStrengthColor = () => {
    switch (passwordStrength) {
      case 'weak':
        return 'text-red-400'
      case 'sedang':
        return 'text-amber-400'
      case 'kuat':
        return 'text-emerald-400'
      default:
        return 'text-zinc-400'
    }
  }

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    const newErrors: Record<string, string> = {}

    if (!name) newErrors.name = 'Nama wajib diisi'
    if (!email) newErrors.email = 'Email wajib diisi'
    else if (!email.includes('@')) newErrors.email = 'Email tidak valid'

    if (!phone) newErrors.phone = 'No. HP wajib diisi'
    else if (!phone.startsWith('+62')) newErrors.phone = 'Format: +62XXXXXXXXX'

    if (!password) newErrors.password = 'Password wajib diisi'
    else if (password.length < 6) newErrors.password = 'Password minimal 6 karakter'

    if (!confirmPassword) newErrors.confirmPassword = 'Konfirmasi password wajib diisi'
    else if (confirmPassword !== password) newErrors.confirmPassword = 'Password tidak cocok'

    if (!agreeTerms) newErrors.terms = 'Anda harus menyetujui syarat dan ketentuan'

    setErrors(newErrors)

    if (Object.keys(newErrors).length === 0) {
      // Handle register
      console.log('Register:', { name, email, phone, password })
    }
  }

  return (
    <div className="min-h-screen bg-background flex flex-col">
      <Navbar />

      <div className="flex-1 flex items-center justify-center px-4 py-12">
        <div className="w-full max-w-md space-y-6">
          {/* Header */}
          <div className="text-center">
            <h1 className="text-3xl font-black text-foreground mb-2">Daftar Sekarang</h1>
            <p className="text-zinc-400">Bergabunglah dengan WAR TICKET</p>
          </div>

          {/* Form */}
          <form onSubmit={handleSubmit} className="space-y-3">
            {/* Name */}
            <div>
              <label className="text-sm font-semibold text-foreground mb-1.5 block">Nama Lengkap</label>
              <Input
                type="text"
                placeholder="John Doe"
                value={name}
                onChange={(e) => {
                  setName(e.target.value)
                  if (errors.name) setErrors({ ...errors, name: '' })
                }}
                className="bg-zinc-900 border-zinc-700 focus:border-amber-400 rounded-xl text-foreground"
              />
              {errors.name && <p className="text-red-400 text-xs mt-1">{errors.name}</p>}
            </div>

            {/* Email */}
            <div>
              <label className="text-sm font-semibold text-foreground mb-1.5 block">Email</label>
              <Input
                type="email"
                placeholder="email@example.com"
                value={email}
                onChange={(e) => {
                  setEmail(e.target.value)
                  if (errors.email) setErrors({ ...errors, email: '' })
                }}
                className="bg-zinc-900 border-zinc-700 focus:border-amber-400 rounded-xl text-foreground"
              />
              {errors.email && <p className="text-red-400 text-xs mt-1">{errors.email}</p>}
            </div>

            {/* Phone */}
            <div>
              <label className="text-sm font-semibold text-foreground mb-1.5 block">No. HP (Format: +62)</label>
              <Input
                type="tel"
                placeholder="+62812345678"
                value={phone}
                onChange={(e) => {
                  setPhone(e.target.value)
                  if (errors.phone) setErrors({ ...errors, phone: '' })
                }}
                className="bg-zinc-900 border-zinc-700 focus:border-amber-400 rounded-xl text-foreground"
              />
              {errors.phone && <p className="text-red-400 text-xs mt-1">{errors.phone}</p>}
            </div>

            {/* Password */}
            <div>
              <label className="text-sm font-semibold text-foreground mb-1.5 block">Password</label>
              <div className="relative">
                <Input
                  type={showPassword ? 'text' : 'password'}
                  placeholder="••••••••"
                  value={password}
                  onChange={(e) => {
                    setPassword(e.target.value)
                    if (errors.password) setErrors({ ...errors, password: '' })
                  }}
                  className="bg-zinc-900 border-zinc-700 focus:border-amber-400 rounded-xl text-foreground pr-10"
                />
                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-zinc-500 hover:text-zinc-400"
                >
                  {showPassword ? <EyeOff size={18} /> : <Eye size={18} />}
                </button>
              </div>
              {errors.password && <p className="text-red-400 text-xs mt-1">{errors.password}</p>}

              {/* Password Strength Indicator */}
              {password && (
                <div className="mt-2 flex items-center gap-2">
                  <div className="flex-1 h-1.5 bg-zinc-800 rounded-full overflow-hidden">
                    <div
                      className={`h-full transition-all ${
                        passwordStrength === 'weak'
                          ? 'w-1/3 bg-red-500'
                          : passwordStrength === 'sedang'
                            ? 'w-2/3 bg-amber-500'
                            : 'w-full bg-emerald-500'
                      }`}
                    />
                  </div>
                  <span className={`text-xs font-semibold ${getStrengthColor()}`}>
                    {passwordStrength === 'weak'
                      ? 'Lemah'
                      : passwordStrength === 'sedang'
                        ? 'Sedang'
                        : 'Kuat'}
                  </span>
                </div>
              )}
            </div>

            {/* Confirm Password */}
            <div>
              <label className="text-sm font-semibold text-foreground mb-1.5 block">Konfirmasi Password</label>
              <div className="relative">
                <Input
                  type={showConfirmPassword ? 'text' : 'password'}
                  placeholder="••••••••"
                  value={confirmPassword}
                  onChange={(e) => {
                    setConfirmPassword(e.target.value)
                    if (errors.confirmPassword) setErrors({ ...errors, confirmPassword: '' })
                  }}
                  className="bg-zinc-900 border-zinc-700 focus:border-amber-400 rounded-xl text-foreground pr-10"
                />
                <button
                  type="button"
                  onClick={() => setShowConfirmPassword(!showConfirmPassword)}
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-zinc-500 hover:text-zinc-400"
                >
                  {showConfirmPassword ? <EyeOff size={18} /> : <Eye size={18} />}
                </button>
              </div>
              {errors.confirmPassword && <p className="text-red-400 text-xs mt-1">{errors.confirmPassword}</p>}

              {/* Password Match Indicator */}
              {confirmPassword && (
                <div className="mt-2 flex items-center gap-2">
                  {password === confirmPassword ? (
                    <>
                      <Check size={16} className="text-emerald-400" />
                      <span className="text-xs text-emerald-400">Password cocok</span>
                    </>
                  ) : (
                    <>
                      <X size={16} className="text-red-400" />
                      <span className="text-xs text-red-400">Password tidak cocok</span>
                    </>
                  )}
                </div>
              )}
            </div>

            {/* Terms Checkbox */}
            <div className="pt-2">
              <label className="flex items-start gap-3 cursor-pointer">
                <input
                  type="checkbox"
                  checked={agreeTerms}
                  onChange={(e) => {
                    setAgreeTerms(e.target.checked)
                    if (errors.terms) setErrors({ ...errors, terms: '' })
                  }}
                  className="mt-1 accent-amber-400"
                />
                <span className="text-xs text-zinc-400">
                  Saya menyetujui{' '}
                  <a href="#" className="text-amber-400 hover:text-amber-300">
                    Syarat dan Ketentuan
                  </a>{' '}
                  dan{' '}
                  <a href="#" className="text-amber-400 hover:text-amber-300">
                    Kebijakan Privasi
                  </a>
                </span>
              </label>
              {errors.terms && <p className="text-red-400 text-xs mt-1">{errors.terms}</p>}
            </div>

            {/* Submit Button */}
            <Button className="w-full bg-amber-400 hover:bg-amber-500 text-zinc-950 font-bold py-6 rounded-xl text-base mt-4">
              Daftar Sekarang
            </Button>
          </form>

          {/* Login Link */}
          <p className="text-center text-zinc-400 text-sm">
            Sudah punya akun?{' '}
            <Link href="/login" className="text-amber-400 hover:text-amber-300 font-semibold transition-colors">
              Masuk di sini
            </Link>
          </p>
        </div>
      </div>
    </div>
  )
}
