import { useNavigate } from 'react-router-dom'
import { useForm } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import { z } from 'zod'
import { useCreateSupplier } from '../../hooks/useSuppliers'
import { Input } from '../../components/Input'
import { Button } from '../../components/Button'

const schema = z.object({
  name: z.string().min(1, 'Name is required'),
  contact_name: z.string().optional(),
  phone: z.string().optional(),
  email: z.string().email('Invalid email').optional().or(z.literal('')),
})

type FormValues = z.infer<typeof schema>

export function SupplierFormPage() {
  const navigate = useNavigate()
  const createSupplier = useCreateSupplier()

  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm<FormValues>({ resolver: zodResolver(schema) })

  const onSubmit = async (values: FormValues) => {
    await createSupplier.mutateAsync({
      name: values.name,
      contact_name: values.contact_name ?? null,
      phone: values.phone ?? null,
      email: values.email || null,
    })
    navigate('/suppliers')
  }

  return (
    <div className="p-6 max-w-lg">
      <h2 className="text-xl font-semibold text-gray-900 mb-6">New Supplier</h2>
      <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
        <Input label="Supplier Name" error={errors.name?.message} {...register('name')} />
        <Input label="Contact Name" error={errors.contact_name?.message} {...register('contact_name')} />
        <Input label="Phone" error={errors.phone?.message} {...register('phone')} />
        <Input label="Email" type="email" error={errors.email?.message} {...register('email')} />
        <div className="flex gap-3 pt-2">
          <Button type="submit" disabled={isSubmitting}>
            {isSubmitting ? 'Saving…' : 'Create Supplier'}
          </Button>
          <Button type="button" variant="secondary" onClick={() => navigate('/suppliers')}>
            Cancel
          </Button>
        </div>
      </form>
    </div>
  )
}
