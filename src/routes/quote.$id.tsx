import { QuotePanel } from '@/lib/quoteshelper'
import { useQuery } from '@tanstack/react-query'
import { createFileRoute } from '@tanstack/react-router'
import { z } from "zod"

const QuoteSchema = z.object({
    id: z.number(), author: z.string(), quote: z.string()
})

const ParamsSchema = z.object({
    id: z.coerce.number().int().positive()
})

export const Route = createFileRoute('/quote/$id')({
  params: {
    parse: (params) => ParamsSchema.parse(params),
    stringify: ({ id }) => ({ id: String(id) }),
  },
  component: RouteComponent,
})

function useQuote({ id }: { id: number }) {
    return useQuery({
        staleTime: 10 * 60 * 1_000,
        queryKey: ['quote', id],
        queryFn: async () => {
            const res = await fetch(`https://dummyjson.com/quotes/${id}`)
            return QuoteSchema.parse(await res.json())
        }
    })
}

function RouteComponent() {
    const { id } = Route.useParams()
    const { data } = useQuote({ id })
    return (
        <div className="p-8">
            {data && <QuotePanel quote={data} />}
        </div>
    )
}
