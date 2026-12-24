import type { Feedback } from '../../types/common'

type FormFeedbackProps = {
  feedback: Feedback
}

export function FormFeedback({ feedback }: FormFeedbackProps) {
  const isError = feedback.type === 'error'

  return (
    <div
      role={isError ? 'alert' : 'status'}
      className={`flex flex-col gap-2 border-l-2 p-4 ${
        isError
          ? 'border-destructive bg-destructive/5 text-destructive'
          : 'border-primary bg-primary/5 text-primary'
      }`}
    >
      <span className="text-sm font-medium uppercase tracking-widest">
        {feedback.title}
      </span>

      <p className="font-inter text-sm">{feedback.message}</p>
    </div>
  )
}
