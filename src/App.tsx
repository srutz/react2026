import { useQuery } from "@tanstack/react-query"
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
function useQuotes({ limit = 3, skip }
     : { limit?: number, skip: number }) {
  return useQuery({
    queryKey: [ "quotes", limit, skip],
    queryFn: () => getQuotes({ limit, skip })
  })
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

export function App() {
  return (
    <div>Hello World</div>
  )
}
  