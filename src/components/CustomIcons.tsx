import React from "react";

export type IconProps = React.SVGProps<SVGSVGElement> & {
  size?: number | string;
};

const RealisticIcon = ({
  children,
  size = 48,
  ...props
}: IconProps & { children: React.ReactNode }) => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    width={size}
    height={size}
    viewBox="0 0 64 64"
    fill="currentColor"
    stroke="currentColor"
    strokeWidth="1.5"
    strokeLinecap="round"
    strokeLinejoin="round"
    {...props}
  >
    {children}
  </svg>
);

export const LatheIcon = (props: IconProps) => (
  <RealisticIcon {...props} fill="none">
    {/* Base Cabinet */}
    <rect x="6" y="44" width="20" height="12" rx="1" />
    <rect x="38" y="44" width="20" height="12" rx="1" />
    <path d="M 6 44 L 58 44" />
    <rect x="10" y="46" width="12" height="8" rx="1" strokeWidth="1" />
    <rect x="42" y="46" width="12" height="8" rx="1" strokeWidth="1" />
    {/* Lathe Bed */}
    <rect x="4" y="38" width="56" height="6" rx="1" />
    <path d="M 4 40 L 60 40" strokeWidth="1" />
    {/* Headstock */}
    <rect x="4" y="20" width="16" height="18" rx="1" />
    <path d="M 6 22 L 18 22" strokeWidth="1" />
    <path d="M 6 26 L 18 26" strokeWidth="1" />
    <circle cx="10" cy="30" r="2" />
    <circle cx="15" cy="32" r="1.5" />
    {/* Chuck */}
    <rect x="20" y="26" width="6" height="6" rx="0.5" />
    <rect x="26" y="27" width="2" height="4" />
    {/* Workpiece */}
    <rect x="28" y="28" width="16" height="2" fill="currentColor" fillOpacity="0.3" stroke="none" />
    {/* Tailstock */}
    <path d="M 48 38 L 48 26 L 44 26 L 42 28 L 42 38 Z" />
    <path d="M 42 28 L 38 28 L 38 30 L 42 30" />
    <circle cx="52" cy="28" r="3" />
    {/* Carriage */}
    <path d="M 32 38 L 32 30 L 38 30 L 38 38 Z" />
    <rect x="34" y="26" width="2" height="4" />
    <circle cx="35" cy="41" r="2" />
  </RealisticIcon>
);

export const MillingIcon = (props: IconProps) => (
  <RealisticIcon {...props} fill="none">
    {/* Base */}
    <path d="M 16 56 L 48 56 L 44 48 L 20 48 Z" />
    {/* Column */}
    <rect x="22" y="16" width="16" height="32" />
    <path d="M 22 16 L 22 8 L 42 8 L 42 16" />
    <circle cx="32" cy="12" r="3" />
    {/* Motor */}
    <rect x="28" y="2" width="8" height="6" rx="1" />
    {/* Spindle head */}
    <path d="M 12 16 L 22 16 L 22 28 L 16 28 L 12 24 Z" />
    <rect x="15" y="20" width="2" height="2" />
    <path d="M 16 28 L 16 34 L 18 34 L 18 28" />
    {/* Milling Cutter */}
    <path d="M 15 34 L 19 34 L 17 38 Z" fill="currentColor" />
    {/* Knee & Table */}
    <path d="M 22 46 L 16 46 L 16 40 L 22 40" />
    <rect x="8" y="38" width="20" height="4" rx="0.5" />
    <circle cx="6" cy="40" r="2" />
    <circle cx="28" cy="40" r="2" />
    <circle cx="16" cy="50" r="2" />
    <path d="M 19 46 L 19 50" />
  </RealisticIcon>
);

export const PressIcon = (props: IconProps) => (
  <RealisticIcon {...props} fill="none">
    {/* Feet */}
    <rect x="14" y="56" width="10" height="4" rx="1" />
    <rect x="40" y="56" width="10" height="4" rx="1" />
    {/* Uprights (H-frame) */}
    <rect x="16" y="12" width="6" height="44" />
    <rect x="42" y="12" width="6" height="44" />
    {/* Top crossbeam */}
    <rect x="12" y="6" width="40" height="6" />
    <circle cx="19" cy="9" r="1.5" fill="currentColor" />
    <circle cx="45" cy="9" r="1.5" fill="currentColor" />
    {/* Bed */}
    <rect x="12" y="40" width="40" height="4" />
    <circle cx="19" cy="42" r="1.5" fill="currentColor" />
    <circle cx="45" cy="42" r="1.5" fill="currentColor" />
    <path d="M 16 38 L 22 38" strokeWidth="1" />
    <path d="M 42 38 L 48 38" strokeWidth="1" />
    {/* Hydraulic cylinder */}
    <rect x="28" y="12" width="8" height="14" />
    <rect x="30" y="26" width="4" height="10" />
    <rect x="26" y="36" width="12" height="4" />
    {/* Pressure Gauge */}
    <circle cx="32" cy="18" r="3" />
    <path d="M 32 18 L 34 16" strokeWidth="1" />
    {/* Pump on side */}
    <rect x="50" y="24" width="4" height="12" />
    <path d="M 52 24 L 56 16" />
    <path d="M 48 28 L 50 28" />
  </RealisticIcon>
);

export const DrillIcon = (props: IconProps) => (
  <RealisticIcon {...props} fill="none">
    {/* Base */}
    <path d="M 22 56 L 42 56 L 38 50 L 26 50 Z" />
    {/* Column */}
    <rect x="30" y="12" width="4" height="38" />
    {/* Table */}
    <path d="M 30 36 L 20 36 L 20 32 L 28 32 L 30 34" />
    <rect x="22" y="30" width="6" height="2" />
    <path d="M 34 36 L 40 36" strokeLinecap="round" />
    {/* Head & Motor */}
    <path d="M 32 12 L 44 12 L 44 20 L 34 20 Z" />
    <path d="M 32 8 L 16 8 L 16 18 L 28 18 L 30 12" />
    <circle cx="24" cy="13" r="2" />
    {/* Spindle & Chuck */}
    <rect x="20" y="18" width="4" height="6" />
    <rect x="21" y="24" width="2" height="4" />
    {/* Drill bit */}
    <path d="M 22 28 L 22 32" strokeWidth="1" strokeDasharray="1 1" />
    {/* Feed handles */}
    <circle cx="28" cy="22" r="2" />
    <path d="M 28 22 L 34 22" />
    <path d="M 28 22 L 25 27" />
    <path d="M 28 22 L 25 17" />
  </RealisticIcon>
);

export const CornShellerIcon = (props: IconProps) => (
  <RealisticIcon {...props} fill="none">
    <path d="M 20 56 L 24 38" />
    <path d="M 44 56 L 40 38" />
    <path d="M 16 52 L 48 52" strokeWidth="1" />
    <path d="M 20 44 L 44 44" strokeWidth="1" />
    {/* Main Cylinder Body */}
    <rect x="16" y="22" width="32" height="16" rx="4" />
    <path d="M 24 22 L 24 38" strokeWidth="1" />
    <path d="M 40 22 L 40 38" strokeWidth="1" />
    {/* Feed Hopper */}
    <path d="M 24 22 L 20 8 L 44 8 L 40 22 Z" />
    {/* Hand Crank / Wheel */}
    <circle cx="16" cy="30" r="8" />
    <circle cx="16" cy="30" r="2" />
    <path d="M 16 30 L 12 24" />
    <circle cx="12" cy="24" r="1.5" fill="currentColor" />
    {/* Corn & Cob Outlet */}
    <path d="M 32 38 L 32 46 L 44 50 L 44 38" />
    <path d="M 48 26 L 56 26 L 56 32 L 48 34" />
  </RealisticIcon>
);

export const CandleIcon = (props: IconProps) => (
  <RealisticIcon {...props} fill="none">
    <rect x="12" y="28" width="40" height="20" rx="2" />
    <path d="M 12 34 L 52 34" strokeWidth="1.5" />
    <path d="M 12 40 L 52 40" strokeWidth="1.5" />
    <path d="M 8 32 L 12 32" />
    <path d="M 8 44 L 12 44" />
    <circle cx="8" cy="32" r="1" />
    <circle cx="8" cy="44" r="1" />
    <rect x="16" y="48" width="4" height="8" />
    <rect x="44" y="48" width="4" height="8" />
    <path d="M 12 52 L 52 52" strokeWidth="1" />
    <path d="M 16 28 L 16 20 L 48 20 L 48 28" />
    <path d="M 20 20 L 20 16" />
    <path d="M 28 20 L 28 16" />
    <path d="M 36 20 L 36 16" />
    <path d="M 44 20 L 44 16" />
    {/* Wicks */}
    <path d="M 20 16 L 20 12" strokeWidth="1" strokeDasharray="2 2" />
    <path d="M 28 16 L 28 12" strokeWidth="1" strokeDasharray="2 2" />
    <path d="M 36 16 L 36 12" strokeWidth="1" strokeDasharray="2 2" />
    <path d="M 44 16 L 44 12" strokeWidth="1" strokeDasharray="2 2" />
    {/* Lifting Crank */}
    <circle cx="56" cy="38" r="4" />
    <circle cx="56" cy="38" r="1" />
  </RealisticIcon>
);

export const DoughMixerIcon = (props: IconProps) => (
  <RealisticIcon {...props} fill="none">
    <path d="M 14 54 L 50 54 L 46 48 L 18 48 Z" />
    <path d="M 18 48 L 22 18 L 30 18" />
    <path d="M 26 18 C 26 10 32 8 40 8 L 48 8 L 48 22 L 34 22 Z" />
    <rect x="44" y="10" width="8" height="10" rx="1" strokeWidth="1" />
    <rect x="46" y="12" width="4" height="6" strokeWidth="1" /> 
    <circle cx="26" cy="18" r="2" />
    {/* Hook */}
    <path d="M 40 22 L 40 32 C 40 36 44 34 44 38 C 44 42 38 42 38 38" strokeWidth="2" />
    {/* Bowl */}
    <path d="M 28 28 L 52 28 C 50 44 46 48 40 48 C 34 48 30 44 28 28 Z" />
    <path d="M 26 32 L 28 32" />
    <path d="M 52 32 L 54 32" />
  </RealisticIcon>
);

export const DistillerIcon = (props: IconProps) => (
  <RealisticIcon {...props} fill="none">
    {/* Pot */}
    <path d="M 12 40 C 8 50 12 56 24 56 C 36 56 40 50 36 40 C 36 32 28 30 28 24 L 20 24 C 20 30 12 32 12 40 Z" />
    <path d="M 16 26 C 24 28 32 28 32 24" strokeWidth="1" />
    {/* Fire */}
    <path d="M 16 56 C 18 52 20 60 22 56 C 24 52 26 58 28 54 C 30 58 32 54 32 58" stroke="none" fill="currentColor" fillOpacity="0.5" />
    {/* Pipe */}
    <path d="M 24 24 L 24 12 C 24 8 28 6 32 6 L 46 6 C 50 6 52 8 52 12 L 52 36" />
    {/* Column */}
    <rect x="44" y="16" width="16" height="20" rx="2" />
    <path d="M 44 20 L 60 20" strokeWidth="1" />
    <path d="M 44 24 L 60 24" strokeWidth="1" />
    <path d="M 44 28 L 60 28" strokeWidth="1" />
    <path d="M 44 32 L 60 32" strokeWidth="1" />
    <path d="M 52 36 L 52 42 L 56 42 L 56 44" />
    <path d="M 56 46 L 56 48" strokeWidth="2" strokeDasharray="1 1" />
    {/* Jug */}
    <path d="M 52 50 C 48 50 48 56 52 58 C 56 58 64 56 60 50 Z" />
  </RealisticIcon>
);

export const FeedChopperIcon = (props: IconProps) => (
  <RealisticIcon {...props} fill="none">
    <path d="M 16 56 L 24 36" />
    <path d="M 48 56 L 40 36" />
    <path d="M 20 46 L 44 46" strokeWidth="1.5" />
    {/* Cutting head */}
    <circle cx="32" cy="24" r="16" />
    <circle cx="32" cy="24" r="12" strokeWidth="1" />
    {/* Blades */}
    <path d="M 32 24 L 32 8" />
    <path d="M 32 24 L 45.8 32" />
    <path d="M 32 24 L 18.2 32" />
    <circle cx="32" cy="24" r="3" />
    {/* Chutes */}
    <path d="M 18 16 L 4 8 L 8 4 L 24 14" />
    <path d="M 6 16 L 10 12" stroke="currentColor" strokeWidth="1" />
    <path d="M 44 34 L 56 44 L 52 48 L 40 38" />
  </RealisticIcon>
);

export const CookStoveIcon = (props: IconProps) => (
  <RealisticIcon {...props} fill="none">
    <rect x="20" y="50" width="24" height="6" rx="2" />
    <rect x="24" y="52" width="16" height="2" fill="currentColor" stroke="none" />
    <path d="M 22 50 L 22 24 L 42 24 L 42 50" />
    <path d="M 22 34 L 42 34" strokeWidth="1" />
    <path d="M 22 42 L 42 42" strokeWidth="1" />
    <path d="M 10 38 L 22 44 L 22 36 L 12 30 Z" />
    {/* Logs */}
    <path d="M 4 36 L 16 42" strokeWidth="3" stroke="currentColor" />
    <path d="M 6 32 L 18 38" strokeWidth="2" stroke="currentColor" />
    <path d="M 20 24 L 20 20" />
    <path d="M 32 24 L 32 20" />
    <path d="M 44 24 L 44 20" />
    <path d="M 16 20 L 48 20" strokeWidth="2" />
    {/* Flame & Pot */}
    <path d="M 28 24 C 26 18 30 16 32 12 C 34 16 38 18 36 24 M 24 24 C 22 20 26 18 26 16 M 40 24 C 38 20 42 18 42 16" stroke="none" fill="currentColor" fillOpacity="0.5" />
    <path d="M 18 20 L 18 8 L 46 8 L 46 20" />
    <path d="M 14 12 L 18 12" />
    <path d="M 46 12 L 50 12" />
    <rect x="18" y="4" width="28" height="4" rx="1" />
  </RealisticIcon>
);

export const RiceHullerIcon = (props: IconProps) => (
  <RealisticIcon {...props} fill="none">
    <path d="M 24 6 L 40 6 L 36 20 L 28 20 Z" />
    <path d="M 28 20 L 28 26 L 36 26 L 36 20" />
    <rect x="20" y="26" width="24" height="16" rx="2" />
    <circle cx="20" cy="34" r="4" />
    <circle cx="20" cy="34" r="1.5" />
    <circle cx="44" cy="34" r="4" />
    <circle cx="44" cy="34" r="1.5" />
    <path d="M 22 42 L 18 56 L 46 56 L 42 42" />
    <path d="M 21 48 L 43 48" strokeWidth="1" />
    <path d="M 26 42 L 26 50 L 30 50 L 30 42" />
    <path d="M 34 42 L 34 50 L 38 50 L 38 42" />
    {/* Falling kernels */}
    <circle cx="28" cy="54" r="1" fill="currentColor" stroke="none" />
    <circle cx="27" cy="57" r="1" fill="currentColor" stroke="none" />
    <circle cx="29" cy="56" r="1" fill="currentColor" stroke="none" />
  </RealisticIcon>
);

export const GearsIcon = (props: IconProps) => (
  <RealisticIcon {...props} fill="none">
    <path d="M 32 14 C 42 14 50 22 50 32 C 50 42 42 50 32 50 C 22 50 14 42 14 32 C 14 22 22 14 32 14 Z" strokeWidth="2" strokeDasharray="4 4" />
    <circle cx="32" cy="32" r="14" />
    <circle cx="32" cy="32" r="6" />
    <circle cx="32" cy="32" r="2" fill="currentColor" />
    <path d="M 32 26 L 32 18" strokeWidth="2" />
    <path d="M 32 46 L 32 38" strokeWidth="2" />
    <path d="M 26 32 L 18 32" strokeWidth="2" />
    <path d="M 46 32 L 38 32" strokeWidth="2" />

    <circle cx="50" cy="18" r="8" />
    <circle cx="50" cy="18" r="3" />
    <path d="M 50 10 C 54 10 58 14 58 18 C 58 22 54 26 50 26" strokeWidth="2" strokeDasharray="3 3" />

    <circle cx="16" cy="48" r="8" />
    <circle cx="16" cy="48" r="3" />
    <path d="M 16 56 C 12 56 8 52 8 48 C 8 44 12 40 16 40" strokeWidth="2" strokeDasharray="3 3" />
  </RealisticIcon>
);

export const SparePartsIcon = (props: IconProps) => (
  <RealisticIcon {...props} fill="none">
    <path d="M 34 16 L 42 10 L 52 10 L 60 16 L 60 26 L 52 32 L 42 32 L 34 26 Z" strokeWidth="1.5" />
    <path d="M 42 10 L 42 32" strokeWidth="1" />
    <path d="M 52 10 L 52 32" strokeWidth="1" />
    <path d="M 42 32 L 20 54" strokeWidth="2" />
    <path d="M 34 26 L 12 48" strokeWidth="2" />
    <path d="M 14 46 L 22 52" strokeWidth="1.5" />
    <path d="M 18 42 L 26 48" strokeWidth="1.5" />
    <path d="M 22 38 L 30 44" strokeWidth="1.5" />
    <path d="M 26 34 L 34 40" strokeWidth="1.5" />
    <path d="M 30 30 L 38 36" strokeWidth="1.5" />
    
    <path d="M 18 10 C 24 6 30 14 22 18 C 14 22 20 30 26 26 M 26 26 C 32 22 38 30 30 34" strokeWidth="2" />
    
    <path d="M 8 20 L 12 14 L 20 14 L 24 20 L 24 26 L 20 32 L 12 32 L 8 26 Z" strokeWidth="1.5" />
    <circle cx="16" cy="23" r="4" />
  </RealisticIcon>
);

export const ShaftIcon = (props: IconProps) => (
  <RealisticIcon {...props} fill="none">
    <rect x="6" y="28" width="8" height="8" />
    <path d="M 6 28 L 4 30 L 4 34 L 6 36 Z" />
    <rect x="14" y="24" width="12" height="16" />
    <path d="M 14 24 L 14 40" strokeWidth="1" />
    <rect x="26" y="16" width="20" height="32" rx="1" />
    <path d="M 26 16 L 26 48" strokeWidth="1" />
    <rect x="30" y="26" width="12" height="4" rx="2" fill="currentColor" fillOpacity="0.2" stroke="none" />
    <rect x="46" y="26" width="10" height="12" />
    <path d="M 46 26 L 46 38" strokeWidth="1" />
    <rect x="56" y="28" width="4" height="8" />
    <path d="M 56 28 L 56 36" strokeWidth="1" />
    <path d="M 2 32 L 62 32" strokeWidth="1" strokeDasharray="4 4" strokeOpacity="0.5" />
  </RealisticIcon>
);

export const BoltsIcon = (props: IconProps) => (
  <RealisticIcon {...props} fill="none">
    <path d="M 14 18 L 14 46 L 24 52 L 24 12 Z" />
    <path d="M 24 12 L 34 18 L 34 46 L 24 52 Z" />
    <path d="M 4 24 L 14 18 L 14 46 L 4 40 Z" />
    <path d="M 4 24 L 4 40" strokeWidth="1" />
    <rect x="34" y="16" width="4" height="32" rx="1" />
    <path d="M 38 20 L 56 20" />
    <path d="M 38 44 L 56 44" />
    <path d="M 40 20 L 40 44" strokeWidth="1.5" />
    <path d="M 44 20 L 44 44" strokeWidth="1.5" />
    <path d="M 48 20 L 48 44" strokeWidth="1.5" />
    <path d="M 52 20 L 52 44" strokeWidth="1.5" />
    <path d="M 56 20 L 56 44" strokeWidth="1.5" />
    <path d="M 56 20 L 60 24 L 60 40 L 56 44" />
    <rect x="42" y="14" width="8" height="36" rx="1" />
    <path d="M 42 22 L 50 22" strokeWidth="1" />
    <path d="M 42 42 L 50 42" strokeWidth="1" />
  </RealisticIcon>
);

export const MetalPartsIcon = (props: IconProps) => (
  <RealisticIcon {...props} fill="none">
    {/* Outline */}
    <path d="M 16 12 L 32 6 L 56 16 L 40 22 Z" strokeWidth="1" fill="currentColor" fillOpacity="0.1" />
    <path d="M 16 12 L 16 44 L 40 54 L 40 22 Z" strokeWidth="1" fill="currentColor" fillOpacity="0.15" />
    <path d="M 16 44 L 32 38 L 56 48 L 40 54 Z" strokeWidth="1" fill="currentColor" fillOpacity="0.2" />
    <circle cx="30" cy="14" r="3" transform="scale(1, 0.7) translate(0, 7)" />
    <circle cx="46" cy="20" r="3" transform="scale(1, 0.7) translate(0, 10)" />
    <ellipse cx="28" cy="34" rx="3" ry="6" />
    <ellipse cx="44" cy="46" rx="4" ry="2" />
    <path d="M 16 12 L 12 14 L 12 46 L 16 44" strokeWidth="1" />
    <path d="M 12 46 L 36 56 L 40 54" strokeWidth="1" />
    <path d="M 36 56 L 60 46 L 56 48" strokeWidth="1" />
    <path d="M 60 46 L 56 16" strokeWidth="1" />
  </RealisticIcon>
);
