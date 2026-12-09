import { useRouter } from 'expo-router'

import { useCategories } from 'features/categories'
import {
  SubscriptionForm,
  subscriptionMessages,
  useCreateSubscription,
} from 'features/subscriptions'
import { Loading } from 'shared/ui/StateView/state-view.index'

export default function NewSubscriptionScreen() {
  const router = useRouter()
  const categories = useCategories()
  const create = useCreateSubscription()

  if (categories.isPending) return <Loading />

  return (
    <SubscriptionForm
      title={subscriptionMessages.newTitle}
      categories={categories.data ?? []}
      isSaving={create.isPending}
      error={create.error ?? categories.error}
      onSubmit={(body) => create.mutate(body, { onSuccess: () => router.back() })}
      onCancel={() => router.back()}
    />
  )
}
