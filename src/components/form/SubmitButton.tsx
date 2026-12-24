import type { PropsWithChildren } from 'react'

type SubmitButtonProps = PropsWithChildren<{
  loading: boolean
  loadingText: string
  disabled?: boolean
}>

export function SubmitButton({
  loading,
  loadingText,
  disabled = false,
  children,
}: SubmitButtonProps) {
  return (
    <button
      type="submit"
      className="flex min-h-12 items-center justify-center gap-3 bg-primary p-4 text-sm uppercase tracking-widest text-primary-foreground disabled:cursor-not-allowed disabled:bg-primary/60"
      disabled={disabled || loading}
    >
      {loading && (
        <span
          aria-hidden="true"
          className="size-4 animate-spin rounded-full border-2 border-current border-r-transparent"
        />
      )}

      {loading ? loadingText : children}
    </button>
  )
}
