import { taskSchema, type TaskFormData } from "@/schemas/task"
import { zodResolver } from "@hookform/resolvers/zod"
import { useForm } from "react-hook-form"
interface TaskFormProps {
  onAdd: (data: TaskFormData) => Promise<unknown>
}

export function TaskForm({ onAdd }: TaskFormProps) {
  // console.log('render taskform')
  const {
    register,
    handleSubmit,
    reset,
    setError,
    // watch,
    formState: { errors, isSubmitted },
  } = useForm<TaskFormData>({
    resolver: zodResolver(taskSchema),
    mode: 'onBlur',
    defaultValues: {
      title: '',
      description: '',
      priority: 'medium'
    }
  })

  // console.log('en vivo', watch('title'))

  const onSubmit = async (data: TaskFormData) => {
    try {
      await onAdd(data)
      reset()
    } catch {
      setError('root', {
        message: 'El servidor no respondio. Tu tarea nose se perdio, intenta de nuevo'
      })
    }
  }


  return (
    <form onSubmit={handleSubmit(onSubmit)} className="mb-6 flex flex-col gap-3">
      <div>
        <label htmlFor="title" className="mb-1 block text-sm text-slate-400">Title</label>
        <input
          id="title"
          {...register('title')}
          aria-invalid={errors.title ? true : false}
          aria-describedby="title-error"
          className={`w-full rounded-md border bg-white px-3 py-2 teext-slate-900 dark:bg-slate-800 dark:text-slate-100 ${
            errors.title ? 'border-rose-500' : 'border-slate-300 dark:border-slate-600'
          }`}
        />
        {
          errors.title && (
            <p id="title-error" className="mt-1 text-sm text-rose-400">{ errors.title.message }</p>
          )
        }
      </div>

      <div>
        <label htmlFor="description" className="mb-1 block text-sm text-slate-400">
          Descripcion <span className="text-slate-500">(opcional)</span>
        </label>
        <textarea
          id="description"
          rows={2}
          {...register('description')}
          aria-invalid={errors.description ? 'true' : 'false'}
          className="w-full rounded-md border bg-white px-3 py-2 teext-slate-900 dark:bg-slate-800 dark:text-slate-100"
        ></textarea>
        {
          errors.description && (
            <p id="description-error" className="mt-1 text-sm text-rose-400">{ errors.description.message }</p>
          )
        }
      </div>

      <div className="fleex items-end gap-3">
        <div className="flex-1">
          <label
            htmlFor="priority"
            className="mb-1 block text-sm text-slate-400"
          >Prioridad</label>
          <select
            id="priority"
            {...register('priority')}
            className="w-full rounded-md border bg-white px-3 py-2 teext-slate-900 dark:bg-slate-800 dark:text-slate-100"
          >
            <option value="urgent">Urgente</option>
            <option value="high">Alta</option>
            <option value="medium">Media</option>
            <option value="low">Baja</option>
          </select>
        </div>

        <button
          type="submit"
          disabled={isSubmitted}
          className="mt-4 rounded-md bg-sky-600 px-4 py-2 font-medium text-white"
        >
          {isSubmitted ? 'Guardando' : 'Agregar'}
        </button>
      </div>

      {
        errors.root && (
          <p role='alert' id="root-error" className="mt-1 text-sm text-rose-400">{ errors.root.message }</p>  
        )
      }
    </form>
  )
}