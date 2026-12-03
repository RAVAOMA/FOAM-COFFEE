import { useState } from 'react'
import FormField from './FormField.jsx'
import { isValidEmail } from '../utils/validators.js'
import { contactSubjects } from '../data/contactSubjects.js'

const initialFormValues = {
  fullName: '',
  email: '',
  subject: '',
  message: '',
}

function validateForm(values) {
  const errors = {}

  if (!values.fullName.trim()) errors.fullName = 'Please enter your full name.'
  if (!isValidEmail(values.email)) errors.email = 'Please enter a valid email address.'
  if (!values.subject) errors.subject = 'Please choose a subject.'
  if (values.message.trim().length < 10) {
    errors.message = 'Please write a message of at least 10 characters.'
  }

  return errors
}

function ContactForm() {
  const [formValues, setFormValues] = useState(initialFormValues)
  const [formErrors, setFormErrors] = useState({})
  const [isSubmitted, setIsSubmitted] = useState(false)

  const handleChange = (event) => {
    const { name, value } = event.target
    setFormValues((previous) => ({ ...previous, [name]: value }))
    setIsSubmitted(false)
  }

  const handleSubmit = (event) => {
    event.preventDefault()
    const errors = validateForm(formValues)
    setFormErrors(errors)

    if (Object.keys(errors).length === 0) {
      setIsSubmitted(true)
      setFormValues(initialFormValues)
    }
  }

  return (
    <form onSubmit={handleSubmit} noValidate>
      {isSubmitted && (
        <div className="alert alert-success" role="status">
          Thanks for reaching out! We will reply to your message soon.
        </div>
      )}

      <FormField
        id="fullName"
        label="Full name"
        value={formValues.fullName}
        onChange={handleChange}
        error={formErrors.fullName}
        isRequired
      />
      <FormField
        id="email"
        label="Email address"
        type="email"
        value={formValues.email}
        onChange={handleChange}
        error={formErrors.email}
        isRequired
      />
      <FormField
        id="subject"
        label="Subject"
        as="select"
        options={contactSubjects}
        value={formValues.subject}
        onChange={handleChange}
        error={formErrors.subject}
        isRequired
      />
      <FormField
        id="message"
        label="Message"
        as="textarea"
        rows={5}
        value={formValues.message}
        onChange={handleChange}
        error={formErrors.message}
        isRequired
      />

      <button type="submit" className="btn btn-dark btn-lg w-100">
        Send message
      </button>
    </form>
  )
}

export default ContactForm
