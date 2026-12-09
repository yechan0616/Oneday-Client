import { useTheme } from '@emotion/react'
import { Stack, useRouter } from 'expo-router'

import { accountMessages } from 'features/account'
import { budgetMessages } from 'features/budgets'
import { categoryMessages } from 'features/categories'
import { subscriptionMessages } from 'features/subscriptions'
import { messages } from 'shared/lib/messages'
import { useStackOptions } from 'shared/lib/navigation'
import { headerItemsOptions } from 'shared/ui/HeaderButton/header-button.index'

// Deep links (Today's "Set a budget") still get Settings underneath to go back to.
export const unstable_settings = { initialRouteName: 'index' }

export default function SettingsLayout() {
  const theme = useTheme()
  const router = useRouter()
  const options = useStackOptions()
  // Forms scroll from the top under a solid bar, like the transaction sheet.
  const formOptions = {
    headerLargeTitleEnabled: false,
    headerTransparent: false,
    headerStyle: { backgroundColor: theme.color.bg.grouped },
  }

  return (
    <Stack
      screenOptions={{ ...options, contentStyle: { backgroundColor: theme.color.bg.grouped } }}
    >
      <Stack.Screen
        name='index'
        options={{
          title: accountMessages.title,
          ...headerItemsOptions({
            right: [{ label: messages.common.done, isProminent: true, onPress: router.dismissAll }],
          }),
        }}
      />
      <Stack.Screen name='account' options={{ title: accountMessages.account }} />
      <Stack.Screen name='budget' options={{ title: budgetMessages.title }} />
      <Stack.Screen name='categories' options={{ title: categoryMessages.title }} />
      <Stack.Screen name='subscriptions/index' options={{ title: subscriptionMessages.title }} />
      <Stack.Screen
        name='subscriptions/new'
        options={{ title: subscriptionMessages.newTitle, ...formOptions }}
      />
      <Stack.Screen
        name='subscriptions/[id]'
        options={{ title: subscriptionMessages.detailTitle, ...formOptions }}
      />
    </Stack>
  )
}
