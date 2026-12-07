import { type SanityConfig } from '@sanity/sdk'
import { SanityApp } from '@sanity/sdk-react'
import { Flex, Spinner } from '@sanity/ui'
import { Events } from './Events'
import { SanityUI } from './SanityUI'

function Loading() {
  return (
    <Flex justify="center" align="center" height="fill">
      <Spinner />
    </Flex>
  )
}

function App() {
  // apps can access many different projects or other sources of data
  const sanityConfigs: SanityConfig[] = [
    {
      projectId: 'jeidgj20',
      dataset: 'production',
    },
  ]

  return (
    <SanityUI>
      <SanityApp config={sanityConfigs} fallback={<Loading />}>
        <Events />
      </SanityApp>
    </SanityUI>
  )
}

export default App
