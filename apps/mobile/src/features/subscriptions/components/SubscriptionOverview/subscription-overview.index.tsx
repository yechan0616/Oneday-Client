import type { Subscription } from '@oneday/api-types'

import { currentMonth, formatShortDay } from 'shared/lib/date'
import { errorMessage } from 'shared/lib/messages'
import { formatWon } from 'shared/lib/money'
import { ListButtonRow } from 'shared/ui/ListButtonRow/list-button-row.index'
import { ListRow } from 'shared/ui/ListRow/list-row.index'
import { ListSection } from 'shared/ui/ListSection/list-section.index'
import { Failure, Loading } from 'shared/ui/StateView/state-view.index'
import { Text } from 'shared/ui/Text/text.index'

import {
  usePayments,
  useSubscriptions,
  useSubscriptionSummary,
  useTogglePayment,
} from '../../api/subscription-queries'
import { subscriptionMessages } from '../../lib/messages'

type SubscriptionOverviewProps = {
  onOpen: (subscription: Subscription) => void
  onAdd: () => void
}

const sectionHeader = (label: string) => (
  <Text variant='footnote' tone='secondary'>
    {label}
  </Text>
)

const priceOf = ({ amount, cycle }: Subscription) =>
  cycle === 'yearly'
    ? subscriptionMessages.perYear(formatWon(amount))
    : subscriptionMessages.perMonth(formatWon(amount))

export function SubscriptionOverview({ onOpen, onAdd }: SubscriptionOverviewProps) {
  const month = currentMonth()
  const subscriptions = useSubscriptions()
  const summary = useSubscriptionSummary(month)
  const payments = usePayments(month)
  const toggle = useTogglePayment(month)

  if (subscriptions.isPending) return <Loading />
  if (subscriptions.isError) {
    return <Failure error={subscriptions.error} onRetry={() => void subscriptions.refetch()} />
  }

  const paymentsFooter = () => {
    if (toggle.error) return errorMessage(toggle.error, subscriptionMessages.problems)
    if (payments.data?.length === 0) return subscriptionMessages.noPayments
    return undefined
  }

  return (
    <>
      {summary.data && (
        <ListSection isInset header={sectionHeader(subscriptionMessages.summary)}>
          <ListRow
            title={subscriptionMessages.monthly}
            detail={formatWon(summary.data.monthlyCommitted)}
            accessory={null}
          />
          <ListRow
            title={subscriptionMessages.active}
            detail={String(summary.data.activeCount)}
            accessory={null}
          />
        </ListSection>
      )}
      <ListSection
        isInset
        header={sectionHeader(subscriptionMessages.thisMonth)}
        footer={paymentsFooter()}
      >
        {payments.data?.map((payment) => (
          <ListRow
            key={payment.id}
            title={payment.subscriptionName}
            subtitle={formatShortDay(payment.billingDate)}
            detail={formatWon(payment.amount)}
            accessory={payment.paid ? 'checkmark' : null}
            onPress={() => toggle.mutate({ id: payment.id, paid: !payment.paid })}
          />
        ))}
      </ListSection>
      <ListSection
        isInset
        header={sectionHeader(subscriptionMessages.all)}
        footer={subscriptions.data.length === 0 ? subscriptionMessages.empty : undefined}
      >
        {subscriptions.data.map((subscription) => (
          <ListRow
            key={subscription.id}
            title={subscription.name}
            subtitle={
              subscription.nextBillingDate
                ? subscriptionMessages.next(formatShortDay(subscription.nextBillingDate))
                : subscriptionMessages.paused
            }
            detail={priceOf(subscription)}
            onPress={() => onOpen(subscription)}
          />
        ))}
        <ListButtonRow label={subscriptionMessages.add} onPress={onAdd} />
      </ListSection>
    </>
  )
}
