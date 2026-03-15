import type { GlobalConfig } from 'payload'

export const Settings: GlobalConfig = {
  slug: 'settings',
  label: 'Site Settings',
  admin: {
    group: 'Settings',
  },
  fields: [
    {
      name: 'artistName',
      type: 'text',
      defaultValue: 'cyberbabyangll',
    },
    {
      name: 'subtitle',
      type: 'text',
      defaultValue: 'drawings · paintings · visions',
    },
    {
      name: 'aboutHeading',
      type: 'text',
      defaultValue: 'About',
    },
    {
      name: 'aboutText',
      type: 'textarea',
    },
    {
      name: 'instagramUrl',
      type: 'text',
    },
    {
      name: 'theme',
      type: 'select',
      defaultValue: 'dark',
      options: [
        { label: 'Dark', value: 'dark' },
        { label: 'Light', value: 'light' },
        { label: 'Custom', value: 'custom' },
      ],
    },
    {
      name: 'colors',
      type: 'group',
      fields: [
        {
          name: 'bg',
          type: 'text',
          defaultValue: '#050505',
        },
        {
          name: 'fg',
          type: 'text',
          defaultValue: '#e8e4df',
        },
        {
          name: 'accent',
          type: 'text',
          defaultValue: '#c4b5a4',
        },
        {
          name: 'orb',
          type: 'text',
          defaultValue: '#ffffff',
        },
      ],
    },
    {
      name: 'noise',
      type: 'number',
      defaultValue: 0.18,
      min: 0,
      max: 0.5,
      admin: {
        step: 0.01,
      },
    },
  ],
}
