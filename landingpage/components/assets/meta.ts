import {
  BannerBackground,
  HeroBackground,
  Mobilebackground,
  MobilebannerBackground,
} from './background'
import { BlogListShape, EllipseShape } from './shape'
import {
  ChevronLeftIcon,
  ChevronRightIcon,
  ExpandIcon1Icon,
  ExpandIcon,
  Staricon,
} from './icon'

export const ASSET_META = [
  {
    name: 'BannerBackground',
    component: BannerBackground,
    group: 'background',
    colorsCount: 2,
  },
  {
    name: 'HeroBackground',
    component: HeroBackground,
    group: 'background',
    colorsCount: 4,
  },
  {
    name: 'Mobilebackground',
    component: Mobilebackground,
    group: 'background',
    colorsCount: 5,
  },
  {
    name: 'MobilebannerBackground',
    component: MobilebannerBackground,
    group: 'background',
    colorsCount: 3,
  },
  {
    name: 'BlogListShape',
    component: BlogListShape,
    group: 'shape',
    colorsCount: 1,
  },
  {
    name: 'EllipseShape',
    component: EllipseShape,
    group: 'shape',
    colorsCount: 1,
  },
  {
    name: 'ChevronLeftIcon',
    component: ChevronLeftIcon,
    group: 'icon',
    colorsCount: 2,
  },
  {
    name: 'ChevronRightIcon',
    component: ChevronRightIcon,
    group: 'icon',
    colorsCount: 2,
  },
  {
    name: 'ExpandIcon1Icon',
    component: ExpandIcon1Icon,
    group: 'icon',
    colorsCount: 1,
  },
  { name: 'ExpandIcon', component: ExpandIcon, group: 'icon', colorsCount: 1 },
  { name: 'Staricon', component: Staricon, group: 'icon', colorsCount: 1 },
]
