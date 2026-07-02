"use client"
import { QueryClient, QueryClientProvider } from "@tanstack/react-query"
import { ReactNode, useState } from "react"

type Props = {
    children: ReactNode
}
export function Providers({children}: Props) {
    const [queryClient] = useState(() => new QueryClient(
        {defaultOptions: {
            queries: {
                staleTime: 1000*60*5
            }
        }}
    ))
    return <QueryClientProvider client={queryClient}>
        {children}
    </QueryClientProvider>
}