import { useNavigate } from "@tanstack/react-router";

export type Quote = {
  id: number; quote: string; author: string;
}
export type QuoteResponse = {
  limit: number; skip: number; total: number;
  quotes: Quote[]
}
export function QuotePanel({ quote } : { quote: Quote}) {
            const navigate = useNavigate()
  return (
    <div className="shadow-xl bg-mauve-100 p-2 m-1 flex rounded-lg
          flex-col gap-2" onClick={() => {
            navigate({
              to: "/quote/$id",
              params: {
                id: quote.id
              }
            })
          }}>
      <div>{quote.quote}</div>
      <div className="text-sm self-end">{quote.author}</div>
    </div>
  )
}
