import {
  ImageContainerBackground,
  DesktopImageContainerBackground,
  BannerBackground,
  HeroBackground,
} from './background'
import { ExpandIcon1Icon, ExpandIcon, Staricon, DotIcon } from './icon'
import { EllipseShape } from './shape'

export const ASSET_META = [
  {
    name: 'ImageContainerBackground',
    component: ImageContainerBackground,
    group: 'background',
    colorsCount: 2,
  },
  {
    name: 'DesktopImageContainerBackground',
    component: DesktopImageContainerBackground,
    group: 'background',
    colorsCount: 4,
  },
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
    name: 'ExpandIcon1Icon',
    component: ExpandIcon1Icon,
    group: 'icon',
    colorsCount: 1,
  },
  { name: 'ExpandIcon', component: ExpandIcon, group: 'icon', colorsCount: 1 },
  { name: 'Doticon', component: DotIcon, group: 'icon', colorsCount: 1 },
  { name: 'Staricon', component: Staricon, group: 'icon', colorsCount: 1 },
  
  {
    name: 'EllipseShape',
    component: EllipseShape,
    group: 'shape',
    colorsCount: 1,
  },
]
