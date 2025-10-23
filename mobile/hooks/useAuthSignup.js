import { useState } from 'react'
import { useSignUp } from '@clerk/clerk-expo'

export const useAuthSignup = () => {
  const { isLoaded, signUp, setActive } = useSignUp()
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState(null)
  const [pendingVerification, setPendingVerification] = useState(false)

  const handleSignUp = async (email, password) => {
    if (!isLoaded) return
    setLoading(true)
    setError(null)

    try {
      await signUp.create({ emailAddress: email, password })
      await signUp.prepareEmailAddressVerification({ strategy: 'email_code' })
      setPendingVerification(true)
    } catch (err) {
      const message =
        err?.errors?.[0]?.longMessage ||
        'Something went wrong while signing up. Please try again.'
      setError(message)
    } finally {
      setLoading(false)
    }
  }

  const handleVerify = async (code) => {
    if (!isLoaded) return
    setLoading(true)
    setError(null)

    try {
      const signUpAttempt = await signUp.attemptEmailAddressVerification({ code })
      if (signUpAttempt.status === 'complete') {
        await setActive({ session: signUpAttempt.createdSessionId })
        return { success: true }
      } else {
        setError('Verification not complete. Try again.')
      }
    } catch (err) {
      console.log(JSON.stringify(err));
      
      const message =
        err?.errors?.[0]?.longMessage || 'Invalid verification code. Please try again.'
      setError(message)
    } finally {
      setLoading(false)
    }
  }

  return {
    handleSignUp,
    handleVerify,
    loading,
    error,
    pendingVerification,
    setPendingVerification,
  }
}
