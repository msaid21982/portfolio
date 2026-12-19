import { useState, type SubmitEvent } from 'react'
import { Button } from '../Button/Button'
import { FormField } from './FormField'
import {
  emptyContactValues,
  hasErrors,
  validateContact,
  type ContactField,
  type ContactValues,
} from './validation'
import './ContactForm.css'

type Touched = Record<ContactField, boolean>

const untouched: Touched = { name: false, email: false, message: false }
const allTouched: Touched = { name: true, email: true, message: true }

export function ContactForm() {
  const [values, setValues] = useState<ContactValues>(emptyContactValues)
  const [touched, setTouched] = useState<Touched>(untouched)
  const [sentTo, setSentTo] = useState<string | null>(null)

  const errors = validateContact(values)
  const visibleError = (field: ContactField) => (touched[field] ? errors[field] : undefined)

  const updateField = (field: ContactField) => (value: string) => {
    setValues((current) => ({ ...current, [field]: value }))
  }

  const touchField = (field: ContactField) => () => {
    setTouched((current) => ({ ...current, [field]: true }))
  }

  const handleSubmit = (event: SubmitEvent<HTMLFormElement>) => {
    event.preventDefault()

    if (hasErrors(errors)) {
      setTouched(allTouched)
      return
    }

    setSentTo(values.name.trim())
    setValues(emptyContactValues)
    setTouched(untouched)
  }

  if (sentTo !== null) {
    return (
      <div className="contact-form contact-form--sent" role="status">
        <span className="contact-form__check" aria-hidden="true">
          ✓
        </span>
        <h2 className="contact-form__sent-title">Thank you, {sentTo}!</h2>
        <p className="contact-form__sent-text">
          Your message has been received. I usually reply within one or two working days.
        </p>
        <button
          type="button"
          className="contact-form__again"
          onClick={() => {
            setSentTo(null)
          }}
        >
          Send another message
        </button>
      </div>
    )
  }

  return (
    <form className="contact-form" noValidate onSubmit={handleSubmit}>
      <div className="contact-form__row">
        <FormField
          id="name"
          label="Name"
          value={values.name}
          error={visibleError('name')}
          autoComplete="name"
          placeholder="Your name"
          onChange={updateField('name')}
          onBlur={touchField('name')}
        />
        <FormField
          id="email"
          label="Email"
          type="email"
          value={values.email}
          error={visibleError('email')}
          autoComplete="email"
          placeholder="you@example.com"
          onChange={updateField('email')}
          onBlur={touchField('email')}
        />
      </div>
      <FormField
        id="message"
        label="Message"
        multiline
        value={values.message}
        error={visibleError('message')}
        placeholder="Tell me about your project, idea or question"
        onChange={updateField('message')}
        onBlur={touchField('message')}
      />
      <div className="contact-form__actions">
        <Button type="submit">Send message</Button>
      </div>
    </form>
  )
}
