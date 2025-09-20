import { useMemo } from 'react'
import { useForm, Controller } from 'react-hook-form'
import { yupResolver } from '@hookform/resolvers/yup'
import { registerSchema } from '@/entities/user/api/validation'

const defaultValues = {
  nickName: '',
  age: '',
  email: '',
  education: '',
  experienceYears: '',
  languages: [],
  married: '',
  hasCar: false,
  priorities: '',
  birthDate: '',
  studyPeriod: { start: '', end: '' },
  password: '',
  confirmPassword: '',
  phone: '',
  website: '',
  photo: '',
}

export const useRegisterForm = () => {
  const form = useForm({
    mode: 'onBlur',
    defaultValues,
    resolver: yupResolver(registerSchema),
  })

  const field = useMemo(
    () => ({
      Controller,
      errors: form.formState.errors,
    }),
    [form.formState.errors]
  )

  return { ...form, field }
}

export default useRegisterForm
