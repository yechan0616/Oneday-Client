import { Stack, useRouter } from 'expo-router'

import { statsMessages } from 'features/stats'
import { messages } from 'shared/lib/messages'
import { useStackOptions } from 'shared/lib/navigation'
import { headerItemsOptions } from 'shared/ui/HeaderButton/header-button.index'

export default function TimelineLayout() {
  const options = useStackOptions()
  const router = useRouter()

  return (
    <Stack screenOptions={options}>
      <Stack.Screen
        name='index'
        options={{
          title: messages.tabs.timeline,
          ...headerItemsOptions({
            right: [
              {
                label: messages.common.settings,
                icon: 'gearshape',
                onPress: () => router.push('/settings'),
              },
            ],
          }),
        }}
      />
      <Stack.Screen name='stats/[month]' options={{ title: statsMessages.title }} />
      <Stack.Screen name='stats/year/[year]' />
    </Stack>
  )
}
