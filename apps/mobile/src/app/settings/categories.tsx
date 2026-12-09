import { CategorySettings } from 'features/categories'
import { Screen } from 'shared/ui/Screen/screen.index'

export default function CategoriesScreen() {
  return (
    <Screen isGrouped>
      <CategorySettings />
    </Screen>
  )
}
