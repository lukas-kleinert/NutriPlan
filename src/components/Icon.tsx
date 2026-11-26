// Ikony zo súborov SVG (stiahnuté z Figmy). tintColor ich prefarbí podľa témy.
import { Image } from 'expo-image';

const icons = {
  'arrow-left': require('@/assets/icons/arrow-left.svg'),
  'arrow-right': require('@/assets/icons/arrow-right.svg'),
  check: require('@/assets/icons/check.svg'),
  'circle-alert': require('@/assets/icons/circle-alert.svg'),
  'circle-check': require('@/assets/icons/circle-check.svg'),
  'circle-user-round': require('@/assets/icons/circle-user-round.svg'),
  leaf: require('@/assets/icons/leaf.svg'),
  sprout: require('@/assets/icons/sprout.svg'),
};

export type IconName = keyof typeof icons;

export function Icon({ name, size, color }: { name: IconName; size: number; color: string }) {
  return <Image source={icons[name]} style={{ width: size, height: size }} tintColor={color} />;
}
