import { useTheme } from '@emotion/react'
import { useRouter } from 'expo-router'
import { NativeTabs } from 'expo-router/native-tabs'

import { messages } from 'shared/lib/messages'

export const unstable_settings = { anchor: 'today' }

export default function TabsLayout() {
  const theme = useTheme()
  const router = useRouter()

  return (
    <NativeTabs tintColor={theme.color.accent.blue}>
      <NativeTabs.Trigger name='today'>
        <NativeTabs.Trigger.Label>{messages.tabs.today}</NativeTabs.Trigger.Label>
        <NativeTabs.Trigger.Icon sf='house.fill' md='home' />
      </NativeTabs.Trigger>
      <NativeTabs.Trigger name='timeline'>
        <NativeTabs.Trigger.Label>{messages.tabs.timeline}</NativeTabs.Trigger.Label>
        <NativeTabs.Trigger.Icon sf='doc.fill' md='description' />
      </NativeTabs.Trigger>
      {/* The separate search slot draws the round + button; it opens a sheet instead of a tab. */}
      <NativeTabs.Trigger
        name='add'
        role='search'
        disabled
        listeners={{ tabPress: () => router.push('/transactions/new') }}
      >
        <NativeTabs.Trigger.Label>{messages.tabs.add}</NativeTabs.Trigger.Label>
        <NativeTabs.Trigger.Icon sf='plus' md='add' />
      </NativeTabs.Trigger>
    </NativeTabs>
  )
}
