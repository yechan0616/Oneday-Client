import { BudgetSettings } from 'features/budgets'
import { currentMonth } from 'shared/lib/date'
import { Screen } from 'shared/ui/Screen/screen.index'

export default function BudgetScreen() {
  return (
    <Screen isGrouped>
      <BudgetSettings month={currentMonth()} />
    </Screen>
  )
}
