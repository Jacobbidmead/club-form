import {createClient} from '@sanity/client'

const projectId = process.env.SANITY_PROJECT_ID

if (!projectId) {
  throw new Error('Missing SANITY_PROJECT_ID in apps/web/.env.local')
}

const client = createClient({
  projectId,
  dataset: process.env.SANITY_DATASET || 'production',
  apiVersion: '2023-11-30',
  useCdn: process.env.NODE_ENV === 'production',
})

export default client
