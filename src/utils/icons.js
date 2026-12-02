/**
 * Named icon map so data files can reference icons by string
 * while keeping imports tree-shakeable.
 */
import { createElement } from 'react'
import {
  BriefcaseBusiness,
  CakeSlice,
  Code2,
  Coffee,
  Croissant,
  CupSoda,
  Egg,
  Globe,
  IceCreamCone,
  MessageCircle,
  Salad,
  Sandwich,
  Soup,
  Sparkles,
  UtensilsCrossed,
  Workflow,
} from 'lucide-react'

const icons = {
  BriefcaseBusiness,
  CakeSlice,
  Code2,
  Coffee,
  Croissant,
  CupSoda,
  Egg,
  Globe,
  IceCreamCone,
  MessageCircle,
  Salad,
  Sandwich,
  Soup,
  Sparkles,
  UtensilsCrossed,
  Workflow,
}

/** <Icon name="Coffee" size={18} /> — renders a lucide icon by name. */
export function Icon({ name, ...props }) {
  return createElement(icons[name] ?? Sparkles, props)
}
