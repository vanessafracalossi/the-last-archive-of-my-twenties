/// <reference types="vite/client" />

interface ImportMetaEnv {
  readonly VITE_ARCHIVE_URL?: string
  readonly VITE_RSVP_URL?: string
}

interface ImportMeta {
  readonly env: ImportMetaEnv
}
