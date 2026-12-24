import { useState } from 'react'
import type { SubmitEvent } from 'react'
import { useAsyncSubmit } from '../hooks/useAsyncSubmit'
import { sendRsvp } from '../services/rsvp.service'
import type { Feedback, Option, YesNo } from '../types/common'
import { FormFeedback } from './form/FormFeedback'
import { RadioGroup } from './form/RadioGroup'
import { SubmitButton } from './form/SubmitButton'
import { TextField } from './form/TextField'

const ATTENDANCE_OPTIONS: Option<YesNo>[] = [
  { label: 'Vou, claro', value: 'sim' },
  { label: 'Não poderei ir', value: 'nao' },
]

const CHILDREN_OPTIONS: Option<YesNo>[] = [
  { label: 'Sim', value: 'sim' },
  { label: 'Não', value: 'nao' },
]

const SUCCESS_FEEDBACK: Record<YesNo, Feedback> = {
  sim: {
    type: 'success',
    title: 'Presença registrada',
    message: 'Seu nome está no livro de visitantes. Nos vemos na abertura!',
  },
  nao: {
    type: 'success',
    title: 'Resposta registrada',
    message: 'Sentiremos sua falta na abertura. Obrigada por responder!',
  },
}

const ERROR_FEEDBACK: Feedback = {
  type: 'error',
  title: 'Envio não confirmado',
  message:
    'Não foi possível confirmar sua resposta. Tente novamente mais tarde.',
}

export function RsvpForm() {
  const [name, setName] = useState('')
  const [attendance, setAttendance] = useState<YesNo | ''>('')
  const [children, setChildren] = useState<YesNo | ''>('')
  const { loading, feedback, submit } = useAsyncSubmit()

  const needsChildren = attendance === 'sim'
  const validForm =
    name.trim() !== '' &&
    attendance !== '' &&
    (!needsChildren || children !== '')

  function resetForm() {
    setName('')
    setAttendance('')
    setChildren('')
  }

  function handleAttendanceChange(value: YesNo) {
    setAttendance(value)

    if (value !== 'sim') {
      setChildren('')
    }
  }

  function handleSubmit(e: SubmitEvent<HTMLFormElement>) {
    e.preventDefault()

    // validForm garante attendance !== '', e o TypeScript estreita o tipo.
    if (!validForm) return

    submit(async () => {
      await sendRsvp({ name, attendance, children })
      resetForm()
      return SUCCESS_FEEDBACK[attendance]
    }, ERROR_FEEDBACK)
  }

  return (
    <form
      className="flex flex-col gap-6 border bg-card p-5 sm:gap-8 sm:p-8"
      onSubmit={handleSubmit}
      aria-busy={loading}
    >
      <span className="uppercase text-muted-foreground">
        Ficha de visitante · RSVP
      </span>

      <TextField
        label="Nome do visitante"
        placeholder="Seu nome"
        value={name}
        onChange={setName}
        disabled={loading}
        required
      />

      <fieldset className="flex flex-col">
        <legend className="mb-4 uppercase tracking-widest">
          Você vem à abertura?
        </legend>

        <RadioGroup
          name="attendance"
          options={ATTENDANCE_OPTIONS}
          value={attendance}
          onChange={handleAttendanceChange}
          disabled={loading}
          required
        />
      </fieldset>

      {needsChildren && (
        <fieldset className="flex flex-col">
          <legend className="mb-4 uppercase tracking-widest">
            Vai levar criança?
          </legend>

          <RadioGroup
            name="children"
            options={CHILDREN_OPTIONS}
            value={children}
            onChange={setChildren}
            disabled={loading}
            required
          />
        </fieldset>
      )}

      <SubmitButton
        loading={loading}
        loadingText="Registrando resposta..."
        disabled={!validForm}
      >
        Confirmar resposta
      </SubmitButton>

      {feedback && <FormFeedback feedback={feedback} />}
    </form>
  )
}
