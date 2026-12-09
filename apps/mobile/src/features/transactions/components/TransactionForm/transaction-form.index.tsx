import { useTheme } from '@emotion/react'
import { Stack } from 'expo-router'
import { useState } from 'react'
import { Alert } from 'react-native'

import type {
  Category,
  CategoryType,
  Transaction,
  WriteTransactionRequest,
} from '@oneday/api-types'

import { categoryName } from 'shared/lib/category-name'
import { errorMessage, messages } from 'shared/lib/messages'
import { formatAmountInput, isValidAmount, parseWon } from 'shared/lib/money'
import { DateField } from 'shared/ui/DateField/date-field.index'
import { headerItemsOptions } from 'shared/ui/HeaderButton/header-button.index'
import { ListButtonRow } from 'shared/ui/ListButtonRow/list-button-row.index'
import { ListRow } from 'shared/ui/ListRow/list-row.index'
import { ListSection } from 'shared/ui/ListSection/list-section.index'
import { SegmentedControl } from 'shared/ui/SegmentedControl/segmented-control.index'
import { Text } from 'shared/ui/Text/text.index'

import { transactionMessages } from '../../lib/messages'

import * as S from './transaction-form.styled'

const TITLE_MAX = 40
const MEMO_MAX = 500

type TransactionFormProps = {
  title: string
  categories: Category[]
  initial?: Transaction
  isSaving: boolean
  error: Error | null
  onSubmit: (body: WriteTransactionRequest) => void
  onCancel: () => void
  onDelete?: () => void
}

export function TransactionForm({
  title,
  categories,
  initial,
  isSaving,
  error,
  onSubmit,
  onCancel,
  onDelete,
}: TransactionFormProps) {
  const theme = useTheme()
  const [type, setType] = useState<CategoryType>(initial?.type ?? 'expense')
  const [amount, setAmount] = useState<number | null>(initial?.amount ?? null)
  const [categoryId, setCategoryId] = useState<string | null>(initial?.category.id ?? null)
  const [name, setName] = useState(initial?.title ?? '')
  const [memo, setMemo] = useState(initial?.memo ?? '')
  const [occurredAt, setOccurredAt] = useState(() =>
    initial ? new Date(initial.occurredAt) : new Date(),
  )

  const visible = categories.filter((category) => category.type === type)
  const selected = visible.find((category) => category.id === categoryId)
  const canSave = isValidAmount(amount) && selected !== undefined && !isSaving

  const handleSave = () => {
    if (!canSave) return
    onSubmit({
      categoryId: selected.id,
      amount,
      occurredAt: occurredAt.toISOString(),
      title: name.trim() || null,
      memo: memo.trim() || null,
    })
  }

  const handleDelete = () => {
    if (!onDelete) return
    Alert.alert(transactionMessages.deleteConfirm, undefined, [
      { text: messages.common.cancel, style: 'cancel' },
      { text: messages.common.delete, style: 'destructive', onPress: onDelete },
    ])
  }

  return (
    <>
      <Stack.Screen
        options={{
          title,
          ...headerItemsOptions({
            left: [{ label: messages.common.cancel, onPress: onCancel }],
            right: [
              {
                label: messages.common.save,
                isProminent: true,
                isDisabled: !canSave,
                onPress: handleSave,
              },
            ],
          }),
        }}
      />
      <S.Scroll
        contentInsetAdjustmentBehavior='automatic'
        keyboardShouldPersistTaps='handled'
        automaticallyAdjustKeyboardInsets
      >
        <S.Content>
          <S.Segment>
            <SegmentedControl
              options={[
                { value: 'expense', label: transactionMessages.expense },
                { value: 'income', label: transactionMessages.income },
              ]}
              value={type}
              onChange={setType}
            />
          </S.Segment>
          <S.AmountInput
            value={formatAmountInput(amount)}
            onChangeText={(text) => setAmount(parseWon(text))}
            placeholder={transactionMessages.amountPlaceholder}
            placeholderTextColor={theme.color.label.tertiary}
            keyboardType='number-pad'
            autoFocus={!initial}
            accessibilityLabel={transactionMessages.amountPlaceholder}
          />
          {error && (
            <S.Message>
              <Text variant='footnote' tone='danger' isCentered>
                {errorMessage(error, transactionMessages.problems)}
              </Text>
            </S.Message>
          )}
          <ListSection
            isInset
            header={
              <Text variant='footnote' tone='secondary'>
                {transactionMessages.category}
              </Text>
            }
            footer={visible.length === 0 ? transactionMessages.noCategories : undefined}
          >
            {visible.map((category) => (
              <ListRow
                key={category.id}
                title={categoryName(category)}
                accessory={category.id === categoryId ? 'checkmark' : null}
                onPress={() => setCategoryId(category.id)}
              />
            ))}
          </ListSection>
          <ListSection
            isInset
            footer={
              initial?.subscriptionPaymentId ? transactionMessages.fromSubscription : undefined
            }
          >
            <S.Field
              value={name}
              onChangeText={setName}
              placeholder={transactionMessages.titlePlaceholder}
              placeholderTextColor={theme.color.label.tertiary}
              maxLength={TITLE_MAX}
              returnKeyType='done'
            />
            <S.Field
              value={memo}
              onChangeText={setMemo}
              placeholder={transactionMessages.memoPlaceholder}
              placeholderTextColor={theme.color.label.tertiary}
              maxLength={MEMO_MAX}
              multiline
            />
            <S.DateRow>
              <Text>{transactionMessages.date}</Text>
              <DateField value={occurredAt} maximumDate={new Date()} onChange={setOccurredAt} />
            </S.DateRow>
          </ListSection>
          {onDelete && (
            <ListSection isInset>
              <ListButtonRow
                label={transactionMessages.delete}
                tone='danger'
                isDisabled={isSaving}
                onPress={handleDelete}
              />
            </ListSection>
          )}
        </S.Content>
      </S.Scroll>
    </>
  )
}
