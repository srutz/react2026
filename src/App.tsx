import { queryOptions, useQuery, useQueryClient } from "@tanstack/react-query"
import { LucideRefreshCcw } from "lucide-react";
import { useEffect, useState, type ReactNode } from "react";
type Quote = {
  id: number; quote: string; author: string;
}
type QuoteResponse = {
  limit: number; skip: number; total: number;
  quotes: Quote[]
}
async function getQuotes({ limit, skip }
    : { limit: number, skip: number }) {
  const res = await fetch("https://dummyjson.com/quotes"
      + "?limit=" + limit + "&skip=" + skip)
  return res.json() as Promise<QuoteResponse>
}
function quotesOptions({ limit = 3, skip }
     : { limit?: number, skip: number }) {
  return queryOptions({
    staleTime: 100 * 60 * 1_000,
    queryKey: [ "quotes", limit, skip],
    queryFn: () => getQuotes({ limit, skip })
  })
}
function useQuotes({ limit, skip }
     : { limit?: number, skip: number }) {
  return useQuery(quotesOptions({ limit, skip }))
}
function QuotePanel({ quote } : { quote: Quote}) {
  return (
    <div className="shadow-xl bg-mauve-100 p-2 m-1 flex 
          flex-col gap-2">
      <div>{quote.quote}</div>
      <div className="text-sm self-end">{quote.author}</div>
    </div>
  )
}
function VerticalPanel({ children } : { children: ReactNode}) {
  return (<div className="flex flex-col gap-4 p-2">{children}</div>)
}

export function App() {
  const PAGE_SIZE = 3
  const [ skip, setSkip ] = useState(0)
  const { data, refetch } = useQuotes({ limit: PAGE_SIZE, skip })
  return (
    <VerticalPanel>
      <div className="flex gap-4">
        <button onClick={() => setSkip(skip - PAGE_SIZE)}>Prev</button>
        <button onClick={() => setSkip(skip + PAGE_SIZE)}>Next</button>
        Skip={skip}
        <button onClick={() => refetch()}><LucideRefreshCcw size={12}/></button>
      </div>
      {data?.quotes.map((q) => { 
        return <QuotePanel key={q.id} quote={q} /> 
    })}
    </VerticalPanel>
  )
}
  