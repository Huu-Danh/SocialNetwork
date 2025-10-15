import { type ReactNode, StrictMode } from 'react'
import { QueryClient, QueryClientProvider } from '@tanstack/react-query'
import { ReactQueryDevtools } from '@tanstack/react-query-devtools'
import { Toaster } from 'sonner'

import __ENV__ from '~/constants/env.const.ts'

const queryClient = new QueryClient()

export default function RootProvider({ children }: Readonly<{ children: ReactNode }>) {
  return (
    <StrictMode>
      <QueryClientProvider client={queryClient}>
        {children}
        <Toaster richColors theme={'system'} />
        {!__ENV__.IS_PRODUCTION && <ReactQueryDevtools initialIsOpen={false} />}
      </QueryClientProvider>
    </StrictMode>
  )
}
