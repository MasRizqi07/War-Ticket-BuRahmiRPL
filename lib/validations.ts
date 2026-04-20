import { z } from 'zod'

// User registration validation
export const registerSchema = z.object({
  name: z.string().min(2, 'Nama minimal 2 karakter').max(50, 'Nama maksimal 50 karakter'),
  email: z.string().email('Email tidak valid'),
  phone: z.string().regex(/^(\+62|62|0)[8-9][0-9]{7,11}$/, 'Format nomor HP tidak valid (+62XXXXXXXXXX)'),
  password: z.string()
    .min(8, 'Password minimal 8 karakter')
    .regex(/^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)/, 'Password harus mengandung huruf besar, kecil, dan angka'),
  confirmPassword: z.string(),
  agreeTerms: z.boolean().refine(val => val === true, 'Anda harus menyetujui syarat dan ketentuan'),
}).refine(data => data.password === data.confirmPassword, {
  message: 'Konfirmasi password tidak cocok',
  path: ['confirmPassword'],
})

// User login validation
export const loginSchema = z.object({
  email: z.string().email('Email tidak valid'),
  password: z.string().min(1, 'Password wajib diisi'),
})

// Payment form validation
export const paymentSchema = z.object({
  fullName: z.string().min(2, 'Nama lengkap minimal 2 karakter'),
  email: z.string().email('Email tidak valid'),
  phone: z.string().regex(/^(\+62|62|0)[8-9][0-9]{7,11}$/, 'Format nomor HP tidak valid'),
  nik: z.string().length(16, 'NIK harus 16 digit').regex(/^\d+$/, 'NIK hanya boleh angka'),
})

// Concert search validation
export const searchSchema = z.object({
  query: z.string().max(100, 'Pencarian maksimal 100 karakter'),
})

// Contact form validation
export const contactSchema = z.object({
  name: z.string().min(2, 'Nama minimal 2 karakter'),
  email: z.string().email('Email tidak valid'),
  subject: z.string().min(5, 'Subjek minimal 5 karakter'),
  message: z.string().min(10, 'Pesan minimal 10 karakter'),
})

// Type exports
export type RegisterForm = z.infer<typeof registerSchema>
export type LoginForm = z.infer<typeof loginSchema>
export type PaymentForm = z.infer<typeof paymentSchema>
export type SearchForm = z.infer<typeof searchSchema>
export type ContactForm = z.infer<typeof contactSchema>