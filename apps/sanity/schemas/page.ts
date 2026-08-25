import {defineField, defineType} from 'sanity'

import {pageComponents} from './page-components'

const slugPattern = /^[a-z0-9]+(?:-[a-z0-9]+)*$/

export const page = defineType({
  name: 'page',
  title: 'Page',
  type: 'document',
  fields: [
    defineField({name: 'title', title: 'Title', type: 'string', validation: (rule) => rule.required()}),
    defineField({
      name: 'slug',
      title: 'Slug',
      type: 'slug',
      options: {source: 'title', slugify: (value) => value.toLowerCase().replace(/\s+/g, '-').slice(0, 96)},
      validation: (rule) =>
        rule.required().custom((value) => {
          const current = (value as {current?: string} | undefined)?.current
          return !current || slugPattern.test(current)
            ? true
            : 'Use only lowercase letters, numbers, and single hyphens (for example, club-signup).'
        }),
    }),
    defineField({
      name: 'components',
      title: 'Components',
      type: 'array',
      of: pageComponents,
    }),
  ],
})
