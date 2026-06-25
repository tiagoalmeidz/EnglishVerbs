/** Lucide icon names bundled in assets/icons/{name}.svg */
export type AppIconName =
  | 'link-2'
  | 'repeat'
  | 'loader'
  | 'calendar'
  | 'clapperboard'
  | 'circle-check'
  | 'sparkles'
  | 'target'
  | 'map-pin'
  | 'book-open'
  | 'zap'
  | 'flame'
  | 'dumbbell'
  | 'trophy'
  | 'crown'
  | 'graduation-cap'
  | 'check'
  | 'x'
  | 'arrow-left'
  | 'arrow-right'
  | 'party-popper'
  | 'award'
  | 'circle-help';

export const DEFAULT_APP_ICON: AppIconName = 'circle-help';

export const APP_ICON_NAMES: AppIconName[] = [
  'link-2',
  'repeat',
  'loader',
  'calendar',
  'clapperboard',
  'circle-check',
  'sparkles',
  'target',
  'map-pin',
  'book-open',
  'zap',
  'flame',
  'dumbbell',
  'trophy',
  'crown',
  'graduation-cap',
  'check',
  'x',
  'arrow-left',
  'arrow-right',
  'party-popper',
  'award',
  'circle-help'
];

export function isAppIconName(value: string): value is AppIconName {
  return (APP_ICON_NAMES as string[]).includes(value);
}

export function resolveAppIconName(value: string): AppIconName {
  return isAppIconName(value) ? value : DEFAULT_APP_ICON;
}

/** @deprecated Use AppIconName */
export type ModuleIconName = AppIconName;

/** @deprecated Use resolveAppIconName */
export const resolveModuleIconName = resolveAppIconName;

/** @deprecated Use DEFAULT_APP_ICON */
export const DEFAULT_MODULE_ICON = DEFAULT_APP_ICON;
