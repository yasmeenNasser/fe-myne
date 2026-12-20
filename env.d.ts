/// <reference types="vite/client" />

// Types for our own VITE_* variables, so `import.meta.env.VITE_API_BASE_URL` autocompletes and
// typos are caught. Add a line here whenever you add a variable to .env.example.
interface ImportMetaEnv {
  /** Where the be-myne backend runs, e.g. http://localhost:8000. Optional: the HTTP client checks it. */
  readonly VITE_API_BASE_URL?: string
}

interface ImportMeta {
  readonly env: ImportMetaEnv
}
