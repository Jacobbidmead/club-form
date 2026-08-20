import {defineField, defineType} from 'sanity'

export const club = defineType({
  name: 'club',
  title: 'Club',
  type: 'document',
  fields: [
    defineField({name: 'name', title: 'Name', type: 'string', validation: (rule) => rule.required()}),
    defineField({name: 'description', title: 'Description', type: 'text'}),
    defineField({name: 'website', title: 'Website', type: 'url'}),
  ],
})
