import { useRouter } from 'expo-router'

import { accountMessages } from 'features/account'
import { budgetMessages } from 'features/budgets'
import { categoryMessages } from 'features/categories'
import { subscriptionMessages } from 'features/subscriptions'
import { ListRow } from 'shared/ui/ListRow/list-row.index'
import { ListSection } from 'shared/ui/ListSection/list-section.index'
import { Screen } from 'shared/ui/Screen/screen.index'

export default function SettingsScreen() {
  const router = useRouter()

  return (
    <Screen isGrouped>
      <ListSection isInset>
        <ListRow title={accountMessages.account} onPress={() => router.push('/settings/account')} />
      </ListSection>
      <ListSection isInset>
        <ListRow title={budgetMessages.title} onPress={() => router.push('/settings/budget')} />
        <ListRow
          title={categoryMessages.title}
          onPress={() => router.push('/settings/categories')}
        />
        <ListRow
          title={subscriptionMessages.title}
          onPress={() => router.push('/settings/subscriptions')}
        />
      </ListSection>
    </Screen>
  )
}
