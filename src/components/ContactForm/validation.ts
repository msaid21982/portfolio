export type ContactField = 'name' | 'email' | 'message'

export type ContactValues = Record<ContactField, string>

export type ContactErrors = Partial<Record<ContactField, string>>

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/
const MIN_MESSAGE_LENGTH = 10

export const emptyContactValues: ContactValues = {
  name: '',
  email: '',
  message: '',
}

export function validateContact(values: ContactValues): ContactErrors {
  const errors: ContactErrors = {}
  const name = values.name.trim()
  const email = values.email.trim()
  const message = values.message.trim()

  if (name.length === 0) {
    errors.name = 'Please enter your name.'
  } else if (name.length < 2) {
    errors.name = 'Name should be at least 2 characters.'
  }

  if (email.length === 0) {
    errors.email = 'Please enter your email.'
  } else if (!EMAIL_PATTERN.test(email)) {
    errors.email = 'Please enter a valid email address.'
  }

  if (message.length === 0) {
    errors.message = 'Please write a message.'
  } else if (message.length < MIN_MESSAGE_LENGTH) {
    errors.message = `Message should be at least ${String(MIN_MESSAGE_LENGTH)} characters.`
  }

  return errors
}

export function hasErrors(errors: ContactErrors): boolean {
  return Object.keys(errors).length > 0
}
