import type { ComponentProps } from "react";
import type { IconDefinition } from "@fortawesome/fontawesome-svg-core";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import {
  faArrowLeft,
  faArrowRight,
  faBars,
  faBed,
  faBell,
  faCalendarDays,
  faCar,
  faCheck,
  faChevronDown,
  faChevronRight,
  faChevronUp,
  faCircleExclamation,
  faCircleInfo,
  faCircleNotch,
  faClock,
  faFilter,
  faGear,
  faHeart,
  faHotel,
  faLocationDot,
  faMagnifyingGlass,
  faMap,
  faMinus,
  faMugHot,
  faPlane,
  faPlus,
  faQrcode,
  faRotateLeft,
  faSort,
  faSquareParking,
  faStar,
  faStarHalfStroke,
  faSuitcase,
  faTicket,
  faTrain,
  faTriangleExclamation,
  faUser,
  faUsers,
  faWifi,
  faXmark,
  faCircleQuestion,
  faPercent,
  faDollarSign,
  faGift,
  faGlobe,
  faHeadset,
  faArrowUp,
  faSuitcaseRolling,
  faCompass,
} from "@fortawesome/free-solid-svg-icons";
import { 
  faXTwitter,
  faInstagram,
  faFacebookF,
  faLinkedinIn,
  faPinterestP,
  faTiktok,
  faYoutube
 } from "@fortawesome/free-brands-svg-icons";
import { faStar as faStarRegular } from "@fortawesome/free-regular-svg-icons";

/**
 * Core icon mapping from Design system.md §5 (37 core icons + loader + star variants).
 */
export const ICONS = {
  search: faMagnifyingGlass,
  calendar: faCalendarDays,
  "location-pin": faLocationDot,
  user: faUser,
  users: faUsers,
  heart: faHeart,
  star: faStar,
  "star-half": faStarHalfStroke,
  "star-outline": faStarRegular,
  filter: faFilter,
  sort: faSort,
  map: faMap,
  hotel: faHotel,
  bed: faBed,
  train: faTrain,
  plane: faPlane,
  car: faCar,
  ticket: faTicket,
  clock: faClock,
  check: faCheck,
  close: faXmark,
  "chevron-down": faChevronDown,
  "chevron-up": faChevronUp,
  "chevron-right": faChevronRight,
  "arrow-left": faArrowLeft,
  "arrow-right": faArrowRight,
  info: faCircleInfo,
  warning: faTriangleExclamation,
  error: faCircleExclamation,
  plus: faPlus,
  minus: faMinus,
  menu: faBars,
  bell: faBell,
  settings: faGear,
  refund: faRotateLeft,
  wifi: faWifi,
  breakfast: faMugHot,
  parking: faSquareParking,
  luggage: faSuitcase,
  "qr-code": faQrcode,
  loader: faCircleNotch,
  twitter: faXTwitter,
  instagram: faInstagram,
  facebook: faFacebookF,
  linkedin: faLinkedinIn,
  pinterest: faPinterestP,
  tiktok: faTiktok,
  youtube: faYoutube,
  circlequestion: faCircleQuestion,
  percent: faPercent,
  dollarsign: faDollarSign,
  gift: faGift,
  globe: faGlobe,
  headset: faHeadset,
  arrowup: faArrowUp,
  suitcaserolling: faSuitcaseRolling,
  compass: faCompass,
} satisfies Record<string, IconDefinition>;

export type IconName = keyof typeof ICONS;
export type IconSize = 16 | 20 | 24;

export interface IconProps {
  name: IconName;
  size?: IconSize;
  className?: string;
  label?: string;
  spin?: boolean;
}

type FontAwesomeStyle = NonNullable<
  ComponentProps<typeof FontAwesomeIcon>["style"]
>;

const SIZE_STYLE: Record<IconSize, FontAwesomeStyle> = {
  16: { width: "16px", height: "16px", fontSize: "16px" },
  20: { width: "20px", height: "20px", fontSize: "20px" },
  24: { width: "24px", height: "24px", fontSize: "24px" },
};

/**
 * Renders a mapped Wayfinder icon at spec size (16, 20, or 24).
 */
export function Icon({
  name,
  size = 20,
  className = "",
  label,
  spin = false,
}: IconProps) {
  const iconDef = ICONS[name];
  const isSpinning = spin || name === "loader";

  return (
    <FontAwesomeIcon
      icon={iconDef}
      style={SIZE_STYLE[size]}
      spin={isSpinning}
      className={`shrink-0 ${className}`.trim()}
      aria-hidden={label ? undefined : true}
      aria-label={label || undefined}
    />
  );
}
