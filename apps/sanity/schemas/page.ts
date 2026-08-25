import {defineField, defineType} from 'sanity'

import {pageComponents} from './page-components'

export const page = defineType({
  name: 'page',
  title: 'Page',
  type: 'document',
  fields: [
    defineField({name: 'title', title: 'Title', type: 'string', validation: (rule) => rule.required()}),
    defineField({name: 'slug', title: 'Slug', type: 'slug', options: {source: 'title'}}),
    defineField({
      name: 'components',
      title: 'Components',
      type: 'array',
      of: pageComponents,
    }),
  ],
})
