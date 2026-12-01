import {
  Camera,
  HardHat,
  Monitor,
  PartyPopper,
  Sprout,
  Truck,
  Wrench,
} from "lucide-react";

const ICONS = {
  hardhat: HardHat,
  camera: Camera,
  truck: Truck,
  sprout: Sprout,
  party: PartyPopper,
  monitor: Monitor,
  wrench: Wrench,
};

export default function CategoryIcon({ name, className = "size-5" }) {
  const Icon = ICONS[name] || Wrench;
  return <Icon className={className} />;
}
