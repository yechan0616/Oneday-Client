import { useTheme } from '@emotion/react'
import { Stack } from 'expo-router'
import { useState } from 'react'
import { Alert, Switch } from 'react-native'

import type {
  BillingCycle,
  Category,
  Subscription,
  WriteSubscriptionRequest,
} from '@oneday/api-types'

import { categoryName } from 'shared/lib/category-name'
import { dayOf, startOfDay, today } from 'shared/lib/date'
import { errorMessage, messages } from 'shared/lib/messages'
import { formatAmountInput, isValidAmount, parseWon } from 'shared/lib/money'
import { DateField } from 'shared/ui/DateField/date-field.index'
import { headerItemsOptions } from 'shared/ui/HeaderButton/header-button.index'
import { ListButtonRow } from 'shared/ui/ListButtonRow/list-button-row.index'
import { ListRow } from 'shared/ui/ListRow/list-row.index'
import { ListSection } from 'shared/ui/ListSection/list-section.index'
import { SegmentedControl } from 'shared/ui/SegmentedControl/segmented-control.index'
import { Text } from 'shared/ui/Text/text.index'

import { subscriptionMessages } from '../../lib/messages'

import * as S from './subscription-form.styled'

const NAME_MAX = 40
const DAYS = { min: 1, max: 31 }

type SubscriptionFormProps = {
  title: string
  categories: Category[]
  initial?: Subscription
  isSaving: boolean
  error: Error | null
  onSubmit: (body: WriteSubscriptionRequest) => void
  onCancel: () => void
  onDelete?: () => void
}

const parseDay = (input: string) => {
  const day = Number(input.replace(/\D/g, ''))
  return Number.isInteger(day) && day >= DAYS.min && day <= DAYS.max ? day : null
}

export function SubscriptionForm({
  title,
  categories,
  initial,
  isSaving,
  error,
  onSubmit,
  onCancel,
  onDelete,
}: SubscriptionFormProps) {
  const theme = useTheme()
  const expense = categories.filter((category) => category.type === 'expense')
  const [name, setName] = useState(initial?.name ?? '')
  const [amount, setAmount] = useState<number | null>(initial?.amount ?? null)
  const [cycle, setCycle] = useState<BillingCycle>(initial?.cycle ?? 'monthly')
  const [dayInput, setDayInput] = useState(String(initial?.billingDay ?? Number(today().slice(8))))
  const [startDate, setStartDate] = useState(initial?.startDate ?? today())
  const [categoryId, setCategoryId] = useState(
    initial?.category.id ?? expense.find((category) => category.key === 'subscriptions')?.id,
  )
  const [autoPay, setAutoPay] = useState(initial?.autoPay ?? false)
  const [isActive, setIsActive] = useState(initial?.active ?? true)

  const billingDay = parseDay(dayInput)
  const canSave =
    name.trim() !== '' &&
    isValidAmount(amount) &&
    billingDay !== null &&
    categoryId !== undefined &&
    !isSaving

  const handleSave = () => {
    if (!canSave) return
    onSubmit({
      name: name.trim(),
      amount,
      cycle,
      billingDay,
      startDate,
      categoryId,
      autoPay,
      active: isActive,
    })
  }

  const handleDelete = () => {
    if (!onDelete) return
    Alert.alert(subscriptionMessages.deleteConfirm, subscriptionMessages.deleteDetail, [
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
          {error && (
            <S.Message>
              <Text variant='footnote' tone='danger' isCentered>
                {errorMessage(error, subscriptionMessages.problems)}
              </Text>
            </S.Message>
          )}
          <ListSection isInset>
            <S.Field
              value={name}
              onChangeText={setName}
              placeholder={subscriptionMessages.namePlaceholder}
              placeholderTextColor={theme.color.label.tertiary}
              maxLength={NAME_MAX}
              autoFocus={!initial}
            />
            <S.Field
              value={formatAmountInput(amount)}
              onChangeText={(text) => setAmount(parseWon(text))}
              placeholder={subscriptionMessages.amountPlaceholder}
              placeholderTextColor={theme.color.label.tertiary}
              keyboardType='number-pad'
              accessibilityLabel={subscriptionMessages.amountPlaceholder}
            />
          </ListSection>
          <S.Segment>
            <SegmentedControl
              options={[
                { value: 'monthly', label: subscriptionMessages.monthlyCycle },
                { value: 'yearly', label: subscriptionMessages.yearlyCycle },
              ]}
              value={cycle}
              onChange={setCycle}
            />
          </S.Segment>
          <ListSection isInset footer={subscriptionMessages.billingDayHint}>
            <S.Row>
              <Text>{subscriptionMessages.billingDay}</Text>
              <S.DayInput
                value={dayInput}
                onChangeText={setDayInput}
                keyboardType='number-pad'
                maxLength={2}
                accessibilityLabel={subscriptionMessages.billingDay}
              />
            </S.Row>
            <S.Row>
              <Text>{subscriptionMessages.startDate}</Text>
              <DateField
                mode='date'
                value={startOfDay(startDate)}
                onChange={(date) => setStartDate(dayOf(date))}
              />
            </S.Row>
            <S.Row>
              <Text>{subscriptionMessages.autoPay}</Text>
              <Switch value={autoPay} onValueChange={setAutoPay} />
            </S.Row>
            <S.Row>
              <Text>{subscriptionMessages.isActive}</Text>
              <Switch value={isActive} onValueChange={setIsActive} />
            </S.Row>
          </ListSection>
          <ListSection
            isInset
            header={
              <Text variant='footnote' tone='secondary'>
                {subscriptionMessages.category}
              </Text>
            }
          >
            {expense.map((category) => (
              <ListRow
                key={category.id}
                title={categoryName(category)}
                accessory={category.id === categoryId ? 'checkmark' : null}
                onPress={() => setCategoryId(category.id)}
              />
            ))}
          </ListSection>
          {onDelete && (
            <ListSection isInset>
              <ListButtonRow
                label={subscriptionMessages.delete}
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
