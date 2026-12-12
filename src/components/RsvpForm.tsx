import { useState } from 'react'
import type { SubmitEvent } from 'react'
import { SelectButton } from './SelectButton'
import { sendRsvp } from '../services/rsvp.service'
import type { YesNo, Option } from '../types/common'

const ATTENDANCE_OPTIONS: Option<YesNo>[] = [
  { label: 'Vou, claro', value: 'sim' },
  { label: 'Não poderei ir', value: 'nao' },
]

const CHILDREN_OPTIONS: Option<YesNo>[] = [
  { label: 'Sim', value: 'sim' },
  { label: 'Não', value: 'nao' },
]

type Feedback = {
  type: 'success' | 'error'
  title: string
  message: string
}

export function RsvpForm() {
  const [name, setName] = useState('')
  const [attendance, setAttendance] = useState<YesNo | ''>('')
  const [children, setChildren] = useState<YesNo | ''>('')
  const [loading, setLoading] = useState(false)
  const [feedback, setFeedback] = useState<Feedback | null>(null)

  const validForm =
    name.trim() !== '' &&
    attendance !== '' &&
    (attendance !== 'sim' || children !== '')

  function resetForm() {
    setName('')
    setAttendance('')
    setChildren('')
  }

  function handleAttendanceChange(value: YesNo | '') {
    setAttendance(value)

    if (value !== 'sim') {
      setChildren('')
    }
  }

  async function handleSubmit(e: SubmitEvent<HTMLFormElement>) {
    e.preventDefault()

    if (!validForm || loading || !attendance) return

    setLoading(true)
    setFeedback(null)

    try {
      await sendRsvp({
        nome: name.trim(),
        presenca: attendance,
        crianca: attendance === 'sim' ? children : '',
      })

      setFeedback(
        attendance === 'sim'
          ? {
              type: 'success',
              title: 'Presença registrada',
              message: 'Seu nome está no livro de visitantes. Nos vemos na abertura!',
            }
          : {
              type: 'success',
              title: 'Resposta registrada',
              message: 'Sentiremos sua falta na abertura. Obrigada por responder!',
            },
      )

      resetForm()
    } catch (error) {
      console.error(error)

      setFeedback({
        type: 'error',
        title: 'Envio não confirmado',
        message: 'Não foi possível confirmar sua resposta. Tente novamente mais tarde.',
      })
    } finally {
      setLoading(false)
    }
  }

  return (
    <form
      className="flex flex-col gap-6 border bg-card p-5 sm:p-8 sm:gap-8"
      onSubmit={handleSubmit}
      aria-busy={loading}
    >
      <span className="uppercase text-muted-foreground">
        Ficha de visitante · RSVP
      </span>

      <div className="flex flex-col gap-1">
        <label
          htmlFor="name"
          className="uppercase tracking-widest font-medium"
        >
          Nome do visitante
        </label>

        <input
          id="name"
          type="text"
          placeholder="Seu nome"
          className="w-full border-b py-3 text-lg font-inter focus:outline-none focus:border-primary disabled:opacity-60"
          value={name}
          onChange={(e) => setName(e.target.value)}
          maxLength={150}
          disabled={loading}
          required
        />
      </div>

      <fieldset className="flex flex-col">
        <legend className="mb-4 uppercase tracking-widest">
          Você vem à abertura?
        </legend>

        <SelectButton
          name="attendance"
          options={ATTENDANCE_OPTIONS}
          value={attendance}
          onChange={handleAttendanceChange}
          disabled={loading}
          required
        />
      </fieldset>

      {attendance === 'sim' && (
        <fieldset className="flex flex-col">
          <legend className="mb-4 uppercase tracking-widest">
            Vai levar criança?
          </legend>

          <SelectButton
            name="children"
            options={CHILDREN_OPTIONS}
            value={children}
            onChange={setChildren}
            disabled={loading}
            required
          />
        </fieldset>
      )}

      <button
        type="submit"
        className="flex min-h-12 items-center justify-center gap-3 bg-primary p-4 text-sm uppercase tracking-widest text-primary-foreground disabled:cursor-not-allowed disabled:bg-primary/60"
        disabled={!validForm || loading}
      >
        {loading && (
          <span
            aria-hidden="true"
            className="size-4 animate-spin rounded-full border-2 border-current border-r-transparent"
          />
        )}

        {loading ? 'Registrando resposta...' : 'Confirmar resposta'}
      </button>

      {feedback && (
        <div
          role={feedback.type === 'error' ? 'alert' : 'status'}
          className={`flex flex-col gap-2 border-l-2 p-4 ${
            feedback.type === 'success'
              ? 'border-primary bg-primary/5 text-primary'
              : 'border-destructive bg-destructive/5 text-destructive'
          }`}
        >
          <span className="uppercase tracking-widest font-medium text-sm">
            {feedback.title}
          </span>

          <p className="font-inter text-sm">
            {feedback.message}
          </p>
        </div>
      )}
    </form>
  )
}