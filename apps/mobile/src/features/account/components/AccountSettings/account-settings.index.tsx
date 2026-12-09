import { Alert } from 'react-native'

import { errorMessage, messages } from 'shared/lib/messages'
import { ListButtonRow } from 'shared/ui/ListButtonRow/list-button-row.index'
import { ListRow } from 'shared/ui/ListRow/list-row.index'
import { ListSection } from 'shared/ui/ListSection/list-section.index'
import { Text } from 'shared/ui/Text/text.index'

import { useDeleteAccount, useMe, useRename } from '../../api/account-queries'
import { accountMessages } from '../../lib/messages'

type AccountSettingsProps = {
  isSigningOut: boolean
  onSignOut: () => void
  onDeleted: () => void
}

export function AccountSettings({ isSigningOut, onSignOut, onDeleted }: AccountSettingsProps) {
  const me = useMe()
  const deleteAccount = useDeleteAccount(onDeleted)
  const rename = useRename()

  // Alert.prompt is iOS-only; Android shows the name without editing (iOS-first app).
  const promptRename = () =>
    Alert.prompt(
      accountMessages.renamePrompt,
      undefined,
      (name) => {
        if (name.trim()) rename.mutate({ name })
      },
      'plain-text',
      me.data?.name ?? '',
    )

  const confirmDelete = () =>
    Alert.alert(accountMessages.deleteConfirm, accountMessages.deleteDetail, [
      { text: messages.common.cancel, style: 'cancel' },
      {
        text: messages.common.delete,
        style: 'destructive',
        onPress: () =>
          Alert.alert(accountMessages.deleteFinal, undefined, [
            { text: messages.common.cancel, style: 'cancel' },
            {
              text: accountMessages.deleteAccount,
              style: 'destructive',
              onPress: () => deleteAccount.mutate(),
            },
          ]),
      },
    ])

  return (
    <>
      <ListSection
        isInset
        header={
          <Text variant='footnote' tone='secondary'>
            {accountMessages.account}
          </Text>
        }
        footer={
          rename.error
            ? errorMessage(rename.error, accountMessages.problems)
            : accountMessages.renameHint
        }
      >
        <ListRow
          title={me.data?.name ?? accountMessages.noName}
          accessory={null}
          onPress={promptRename}
        />
        <ListButtonRow
          label={accountMessages.signOut}
          isDisabled={isSigningOut}
          onPress={onSignOut}
        />
      </ListSection>
      <ListSection
        isInset
        footer={
          deleteAccount.error ? errorMessage(deleteAccount.error) : accountMessages.deleteFooter
        }
      >
        <ListButtonRow
          label={accountMessages.deleteAccount}
          tone='danger'
          isDisabled={deleteAccount.isPending}
          onPress={confirmDelete}
        />
      </ListSection>
    </>
  )
}
