import { useLocalSearchParams, useRouter } from 'expo-router'

import { useCategories } from 'features/categories'
import {
  TransactionForm,
  transactionMessages,
  useDeleteTransaction,
  useTransaction,
  useUpdateTransaction,
} from 'features/transactions'
import { Failure, Loading } from 'shared/ui/StateView/state-view.index'

export default function TransactionScreen() {
  const router = useRouter()
  const { id } = useLocalSearchParams<{ id: string }>()
  const transaction = useTransaction(id)
  const categories = useCategories()
  const update = useUpdateTransaction(id)
  const remove = useDeleteTransaction(id)

  if (transaction.isPending) return <Loading />
  if (transaction.isError) {
    return <Failure error={transaction.error} onRetry={() => void transaction.refetch()} />
  }

  return (
    <TransactionForm
      title={transactionMessages.detailTitle}
      categories={categories.data ?? []}
      initial={transaction.data}
      isSaving={update.isPending || remove.isPending}
      error={update.error ?? remove.error ?? categories.error}
      onSubmit={(body) => update.mutate(body, { onSuccess: () => router.back() })}
      onCancel={() => router.back()}
      onDelete={() => remove.mutate(undefined, { onSuccess: () => router.back() })}
    />
  )
}
