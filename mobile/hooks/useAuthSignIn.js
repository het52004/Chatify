import { useState } from 'react'
import { useSignIn } from '@clerk/clerk-expo'

export const useAuthSignIn = () => {
  const { signIn, setActive, isLoaded } = useSignIn()
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState(null)

  const handleSignIn = async (email, password) => {
    if (!isLoaded) return

    setLoading(true)
    setError(null)

    try {
      const signInAttempt = await signIn.create({
        identifier: email,
        password,
      })

      if (signInAttempt.status === 'complete') {
        await setActive({ session: signInAttempt.createdSessionId })
        return { success: true, signInAttempt }
      } else {
        setError('Unexpected response from server. Please try again.')
        return { success: false, signInAttempt }
      }
    } catch (err) {
      const message =
        err?.errors?.[0]?.longMessage ||
        'Something went wrong while signing in. Please check your credentials.'

      console.log(JSON.stringify(err));

      setError(message)
      return { success: false, error: message }
    } finally {
      setLoading(false)
    }
  }

  return {
    handleSignIn,
    loading,
    error,
    isLoaded,
  }
}
