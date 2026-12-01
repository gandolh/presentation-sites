import type { SidebarsConfig } from '@docusaurus/plugin-content-docs'

const sidebars: SidebarsConfig = {
  docs: [
    {
      type: 'category',
      label: 'Start here',
      collapsible: false,
      items: [
        { type: 'doc', id: 'index', label: 'About this site' },
        { type: 'doc', id: 'wiki/readme', label: 'README' },
        { type: 'doc', id: 'wiki/product', label: 'The product' },
        { type: 'doc', id: 'wiki/brief', label: 'The brief' },
      ],
    },
    {
      type: 'category',
      label: 'Design',
      collapsible: false,
      items: [
        { type: 'doc', id: 'wiki/design', label: 'The design system' },
      ],
    },
    {
      type: 'category',
      label: 'Operating it',
      collapsible: false,
      items: [
        { type: 'doc', id: 'wiki/marketing', label: 'Marketing' },
        { type: 'doc', id: 'wiki/legal', label: 'Legal' },
        { type: 'doc', id: 'wiki/status', label: 'Status' },
      ],
    },
  ],
}

export default sidebars
