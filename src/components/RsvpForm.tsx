import { useState } from 'react'
import { SelectButton } from './SelectButton'
import type { YesNo, Option } from '../types/common'

const ATTENDANCE_OPTIONS: Option<YesNo>[] = [
  { label: 'Vou, claro', value: 'sim' },
  { label: 'Não poderei ir', value: 'nao' },
]

const CHILDREN_OPTIONS: Option<YesNo>[] = [
  { label: 'Sim', value: 'sim' },
  { label: 'Não', value: 'nao' },
]

export function RsvpForm() {
  const [name, setName] = useState('')
  const [attendance, setAttendance] = useState<YesNo | ''>('')
  const [children, setChildren] = useState<YesNo | ''>('')

  const validForm = name.trim() !== '' && attendance !== ''

  function handleSubmit(e: React.SubmitEvent<HTMLFormElement>) {
    e.preventDefault()
    console.log({ nome: name, presenca: attendance, crianca: children })
  }

  function handleAttendanceChange(value: YesNo | '') {
    setAttendance(value)
    if (value !== 'sim') setChildren('')
  }

  return (
    <form
      className="flex flex-col gap-6 border bg-card p-5 sm:p-8 sm:gap-8"
      onSubmit={handleSubmit}
    >
      <span className="uppercase text-muted-foreground">
        Ficha de visitante · RSVP
      </span>
      <div className="flex flex-col gap-1">
        <label htmlFor="name" className="uppercase tracking-widest font-medium">
          Nome do visitante
        </label>
        <input
          id="name"
          type="text"
          placeholder="Seu nome"
          className="w-full border-b py-3 text-lg font-inter focus:outline-none focus:border-primary"
          value={name}
          onChange={(e) => setName(e.target.value)}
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
          />
        </fieldset>
      )}
      <button
        type="submit"
        className="min-h-12 bg-primary p-4 text-sm uppercase tracking-widest text-primary-foreground disabled:cursor-not-allowed disabled:bg-primary/60"
        disabled={!validForm}
      >
        Confirmar resposta
      </button>
    </form>
  )
}
