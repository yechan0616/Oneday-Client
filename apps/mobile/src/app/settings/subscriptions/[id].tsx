import { useLocalSearchParams, useRouter } from 'expo-router'

import { useCategories } from 'features/categories'
import {
  SubscriptionForm,
  subscriptionMessages,
  useDeleteSubscription,
  useSubscription,
  useUpdateSubscription,
} from 'features/subscriptions'
import { Failure, Loading } from 'shared/ui/StateView/state-view.index'

export default function SubscriptionScreen() {
  const router = useRouter()
  const { id } = useLocalSearchParams<{ id: string }>()
  const subscription = useSubscription(id)
  const categories = useCategories()
  const update = useUpdateSubscription(id)
  const remove = useDeleteSubscription(id)

  if (subscription.isPending || categories.isPending) return <Loading />
  if (subscription.isError) {
    return (
      <Failure
        error={subscription.error}
        onRetry={() => void subscription.refetch()}
        domain={subscriptionMessages.problems}
      />
    )
  }

  return (
    <SubscriptionForm
      title={subscriptionMessages.detailTitle}
      categories={categories.data ?? []}
      initial={subscription.data}
      isSaving={update.isPending || remove.isPending}
      error={update.error ?? remove.error ?? categories.error}
      onSubmit={(body) => update.mutate(body, { onSuccess: () => router.back() })}
      onCancel={() => router.back()}
      onDelete={() => remove.mutate(undefined, { onSuccess: () => router.back() })}
    />
  )
}
