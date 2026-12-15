import { useQuotes } from '@/App'
import { QuotePanel } from '@/lib/quoteshelper'
import { createFileRoute } from '@tanstack/react-router'

export const Route = createFileRoute('/quotes')({
  component: QuotesComponent,
})

function QuotesComponent() {
  const { data: quotes } = useQuotes({ skip: 0, limit: 50 })
  return <div className="p-4 flex flex-col gap-4">
    {quotes?.quotes.map((q) => (
      <QuotePanel key={q.id} quote={q} />
    ))}
  </div>
}
