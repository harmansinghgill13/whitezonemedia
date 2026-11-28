import { useState } from 'react'

// Replace this with your actual key from https://web3forms.com (free, 250 subs/month)
// Or set VITE_WEB3FORMS_KEY in a .env file
const ACCESS_KEY = import.meta.env.VITE_WEB3FORMS_KEY || '6fd232ad-6b84-4190-89b8-eaeccc1f46b9'

// Your Google Apps Script URL that sends the brochure + greeting email
const BROCHURE_SCRIPT_URL =
  'https://script.google.com/macros/s/AKfycbwZFg420KcfwyjzBTI60KFMqFTyVxoud9utYBqUmkcqy3H0WsBGW4BlpSovAHEGZvoy/exec'

/**
 * Fire the Google Apps Script to send brochure + greeting to the user's email.
 * This runs in the background ("fire and forget") so it doesn't block the UI.
 */
const sendBrochure = (email) => {
  if (!email) return
  fetch(BROCHURE_SCRIPT_URL, {
    method: 'POST',
    mode: 'no-cors',
    headers: { 'Content-Type': 'text/plain' },
    body: JSON.stringify({ email: email.trim() }),
  }).catch(() => {
    // Silently fail — the main form submission already succeeded
  })
}

export default function useFormSubmit() {
  const [status, setStatus] = useState('idle') // idle | loading | success | error
  const [message, setMessage] = useState('')

  const submit = async (formData) => {
    setStatus('loading')
    setMessage('')

    try {
      const payload = {
        access_key: ACCESS_KEY,
        ...formData,
      }

      const res = await fetch('https://api.web3forms.com/submit', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload),
      })

      const result = await res.json()

      if (result.success) {
        // Send brochure + greeting email to the user (if they provided an email)
        sendBrochure(formData.email)

        setStatus('success')
        setMessage('Thanks! Your message has been sent successfully.')
        return true
      } else {
        setStatus('error')
        setMessage(result.message || 'Something went wrong. Please try again.')
        return false
      }
    } catch {
      setStatus('error')
      setMessage('Network error. Please check your connection and try again.')
      return false
    }
  }

  const reset = () => {
    setStatus('idle')
    setMessage('')
  }

  return { status, message, submit, reset }
}
