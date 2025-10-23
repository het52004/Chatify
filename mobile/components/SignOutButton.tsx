// app/components/SignOutButton.tsx
import { Button } from 'react-native'
import { useAuth } from '@clerk/clerk-expo'

export function SignOutButton() {
  const { signOut } = useAuth()
  return <Button title="Sign Out" onPress={() => signOut()} />
}
