import { useTheme } from '@emotion/react'
import { Stack, useRouter } from 'expo-router'

import { accountMessages } from 'features/account'
import { messages } from 'shared/lib/messages'
import { useStackOptions } from 'shared/lib/navigation'
import { headerItemsOptions } from 'shared/ui/HeaderButton/header-button.index'

export default function SettingsLayout() {
  const theme = useTheme()
  const router = useRouter()
  const options = useStackOptions()

  return (
    <Stack
      screenOptions={{ ...options, contentStyle: { backgroundColor: theme.color.bg.grouped } }}
    >
      <Stack.Screen
        name='index'
        options={{
          title: accountMessages.title,
          ...headerItemsOptions({
            right: [{ label: messages.common.done, isProminent: true, onPress: router.back }],
          }),
        }}
      />
    </Stack>
  )
}
