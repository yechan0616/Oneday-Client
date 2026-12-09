import { useRouter } from 'expo-router'

import { useCategories } from 'features/categories'
import { TransactionForm, transactionMessages, useCreateTransaction } from 'features/transactions'

export default function NewTransactionScreen() {
  const router = useRouter()
  const categories = useCategories()
  const create = useCreateTransaction()

  return (
    <TransactionForm
      title={transactionMessages.newTitle}
      categories={categories.data ?? []}
      isSaving={create.isPending}
      error={create.error ?? categories.error}
      onSubmit={(body) => create.mutate(body, { onSuccess: () => router.back() })}
      onCancel={() => router.back()}
    />
  )
}
