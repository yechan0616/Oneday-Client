import { AccountSettings } from 'features/account'
import { useSession, useSignOut } from 'features/auth'
import { Screen } from 'shared/ui/Screen/screen.index'

export default function SettingsScreen() {
  const signOut = useSignOut()
  const { endSession } = useSession()

  return (
    <Screen isGrouped>
      <AccountSettings
        isSigningOut={signOut.isPending}
        onSignOut={() => signOut.mutate()}
        onDeleted={() => void endSession()}
      />
    </Screen>
  )
}
