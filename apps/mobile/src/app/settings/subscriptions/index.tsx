import { useRouter } from 'expo-router'

import { SubscriptionOverview } from 'features/subscriptions'
import { Screen } from 'shared/ui/Screen/screen.index'

export default function SubscriptionsScreen() {
  const router = useRouter()

  return (
    <Screen isGrouped>
      <SubscriptionOverview
        onOpen={({ id }) =>
          router.push({ pathname: '/settings/subscriptions/[id]', params: { id } })
        }
        onAdd={() => router.push('/settings/subscriptions/new')}
      />
    </Screen>
  )
}
