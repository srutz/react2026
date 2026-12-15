import { createFileRoute } from '@tanstack/react-router'

export const Route = createFileRoute('/quotes')({
  component: QuotesComponent,
})

function QuotesComponent() {
  return <div>Hello "/quotes"!</div>
}
