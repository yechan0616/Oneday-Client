import { useState } from 'react'
import { Alert } from 'react-native'

import type { Category, CategoryType } from '@oneday/api-types'

import { categoryName } from 'shared/lib/category-name'
import { errorMessage, messages } from 'shared/lib/messages'
import { ListButtonRow } from 'shared/ui/ListButtonRow/list-button-row.index'
import { ListRow } from 'shared/ui/ListRow/list-row.index'
import { ListSection } from 'shared/ui/ListSection/list-section.index'
import { SegmentedControl } from 'shared/ui/SegmentedControl/segmented-control.index'
import { Failure, Loading } from 'shared/ui/StateView/state-view.index'

import {
  useCategories,
  useCreateCategory,
  useDeleteCategory,
  useUpdateCategory,
} from '../../api/category-queries'
import { categoryMessages } from '../../lib/messages'

import * as S from './category-settings.styled'

// Alert.prompt is iOS-only; on Android adding and renaming do nothing (iOS-first app).
export function CategorySettings() {
  const [type, setType] = useState<CategoryType>('expense')
  const categories = useCategories()
  const create = useCreateCategory()
  const update = useUpdateCategory()
  const remove = useDeleteCategory()
  const error = create.error ?? update.error ?? remove.error

  if (categories.isPending) return <Loading />
  if (categories.isError) {
    return <Failure error={categories.error} onRetry={() => void categories.refetch()} />
  }

  const visible = categories.data.filter((category) => category.type === type)

  const promptNew = () =>
    Alert.prompt(categoryMessages.newPrompt, undefined, (name) => {
      if (name.trim()) create.mutate({ type, name })
    })

  const promptRename = (category: Category) =>
    Alert.prompt(
      categoryMessages.renamePrompt,
      undefined,
      (name) => {
        if (name.trim()) update.mutate({ id: category.id, name })
      },
      'plain-text',
      categoryName(category),
    )

  const confirmDelete = (category: Category) =>
    Alert.alert(categoryMessages.deleteConfirm(categoryName(category)), undefined, [
      { text: messages.common.cancel, style: 'cancel' },
      {
        text: categoryMessages.delete,
        style: 'destructive',
        onPress: () => remove.mutate(category.id),
      },
    ])

  const openActions = (category: Category) =>
    Alert.alert(categoryName(category), undefined, [
      { text: categoryMessages.rename, onPress: () => promptRename(category) },
      {
        text: categoryMessages.delete,
        style: 'destructive',
        onPress: () => confirmDelete(category),
      },
      { text: messages.common.cancel, style: 'cancel' },
    ])

  return (
    <>
      <S.Segment>
        <SegmentedControl
          options={[
            { value: 'expense', label: categoryMessages.expense },
            { value: 'income', label: categoryMessages.income },
          ]}
          value={type}
          onChange={setType}
        />
      </S.Segment>
      <ListSection
        isInset
        footer={error ? errorMessage(error, categoryMessages.problems) : categoryMessages.footer}
      >
        {visible.map((category) => (
          <ListRow
            key={category.id}
            title={categoryName(category)}
            accessory={null}
            onPress={() => openActions(category)}
          />
        ))}
        <ListButtonRow
          label={categoryMessages.add}
          isDisabled={create.isPending}
          onPress={promptNew}
        />
      </ListSection>
    </>
  )
}
