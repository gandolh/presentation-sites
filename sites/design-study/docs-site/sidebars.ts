import type { SidebarsConfig } from '@docusaurus/plugin-content-docs'

const sidebars: SidebarsConfig = {
  docs: [
    {
      type: 'category',
      label: 'Start here',
      collapsible: false,
      items: [
        { type: 'doc', id: 'index', label: 'About this study' },
        { type: 'doc', id: 'wiki/readme', label: 'README' },
        { type: 'doc', id: 'wiki/product', label: 'The product' },
        { type: 'doc', id: 'wiki/design', label: 'The chrome and the seams' },
      ],
    },
    {
      type: 'category',
      label: 'The nineteen',
      collapsible: false,
      items: [
        { type: 'doc', id: 'wiki/styles', label: 'How they are documented' },
        { type: 'doc', id: 'wiki/minimalism', label: 'Minimalism' },
        { type: 'doc', id: 'wiki/swiss', label: 'Swiss' },
        { type: 'doc', id: 'wiki/bento', label: 'Bento Grid' },
        { type: 'doc', id: 'wiki/brutalism', label: 'Brutalism' },
        { type: 'doc', id: 'wiki/neo-brutalism', label: 'NeoBrutalism' },
        { type: 'doc', id: 'wiki/pixel', label: 'Pixel Art' },
        { type: 'doc', id: 'wiki/maximalism', label: 'Maximalism' },
        { type: 'doc', id: 'wiki/surrealism', label: 'Surrealism' },
        { type: 'doc', id: 'wiki/bohemian', label: 'Bohemian' },
        { type: 'doc', id: 'wiki/painterly-anime', label: 'Painterly Anime' },
        { type: 'doc', id: 'wiki/ethereal', label: 'Ethereal' },
        { type: 'doc', id: 'wiki/y2k', label: 'Y2K Chrome' },
        { type: 'doc', id: 'wiki/skeuomorphism', label: 'Skeuomorphism' },
        { type: 'doc', id: 'wiki/neumorphism', label: 'Neumorphism' },
        { type: 'doc', id: 'wiki/claymorphism', label: 'Claymorphism' },
        { type: 'doc', id: 'wiki/material-expressive', label: 'Material 3 Expressive' },
        { type: 'doc', id: 'wiki/glassmorphism', label: 'Glassmorphism' },
        { type: 'doc', id: 'wiki/liquid-glass', label: 'Liquid Glass' },
        { type: 'doc', id: 'wiki/spatial', label: 'Spatial UI' },
      ],
    },
  ],
}

export default sidebars
