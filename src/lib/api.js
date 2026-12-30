// Calls the app's backend. A failed call throws an ApiError with the code the backend sent, if any.
export class ApiError extends Error {
  constructor(message, code) {
    super(message)
    this.code = code
  }
}

export async function apiGet(path) {
  const response = await fetch(`${window.CONFIG.API_URL}${path}`)
  const data = await response.json().catch(() => ({}))
  if (!response.ok) {
    throw new ApiError(data.error || 'Something went wrong.', data.code)
  }
  return data
}
