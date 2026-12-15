import { queryOptions, useQuery } from "@tanstack/react-query"
import { LucideRefreshCcw } from "lucide-react";
import { useState, type ReactNode } from "react";
import { QuotePanel, type QuoteResponse } from "./lib/quoteshelper";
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
export function useQuotes({ limit, skip }
     : { limit?: number, skip: number }) {
  return useQuery(quotesOptions({ limit, skip }))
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
  

