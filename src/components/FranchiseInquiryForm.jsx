import { useState } from 'react'
import FormField from './FormField.jsx'
import { isValidEmail, isValidPhilippinePhoneNumber } from '../utils/validators.js'
import { franchisePackages } from '../data/franchisePackages.js'

const initialFormValues = {
  fullName: '',
  email: '',
  phoneNumber: '',
  packageId: '',
  message: '',
}

const packageOptions = franchisePackages.map((franchisePackage) => ({
  value: franchisePackage.id,
  label: franchisePackage.name,
}))

function validateForm(values) {
  const errors = {}

  if (!values.fullName.trim()) errors.fullName = 'Please enter your full name.'
  if (!isValidEmail(values.email)) errors.email = 'Please enter a valid email address.'
  if (!isValidPhilippinePhoneNumber(values.phoneNumber)) {
    errors.phoneNumber = 'Please enter a valid mobile number, such as 0917 123 4567.'
  }
  if (!values.packageId) errors.packageId = 'Please choose a package.'

  return errors
}

function FranchiseInquiryForm() {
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
          Thank you! Our franchise team will reach out to you soon.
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
        id="phoneNumber"
        label="Mobile number"
        type="tel"
        placeholder="0917 123 4567"
        value={formValues.phoneNumber}
        onChange={handleChange}
        error={formErrors.phoneNumber}
        isRequired
      />
      <FormField
        id="packageId"
        label="Package of interest"
        as="select"
        options={packageOptions}
        value={formValues.packageId}
        onChange={handleChange}
        error={formErrors.packageId}
        isRequired
      />
      <FormField
        id="message"
        label="Tell us about your plans"
        as="textarea"
        value={formValues.message}
        onChange={handleChange}
      />

      <button type="submit" className="btn btn-dark btn-lg w-100">
        Send inquiry
      </button>
    </form>
  )
}

export default FranchiseInquiryForm
