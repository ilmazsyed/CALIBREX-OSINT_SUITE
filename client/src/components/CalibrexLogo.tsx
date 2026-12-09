
import React, { useId } from 'react';

interface CalibrexLogoProps {
  size?: number;
  className?: string;
  isOffline?: boolean; // turns the icon red while the app is offline
}

// The Calibrex Intelligence Studio logo: the Calibrex C with three linked points, for
// connecting the evidence. Drawn by tools/logos.py in the Calibrex website repository.
const CalibrexLogo: React.FC<CalibrexLogoProps> = ({ size = 64, className = "", isOffline = false }) => {
  const id = useId().replace(/:/g, '');
  const gid = `cx-is-g-${id}`, sid = `cx-is-s-${id}`;
  return (
    <div className={`relative ${className}`} style={{ width: size, height: size }}>
      <svg viewBox="0 0 512 512" xmlns="http://www.w3.org/2000/svg" className="w-full h-full drop-shadow-[0_0_15px_rgba(91,141,239,0.45)]" role="img" aria-label="Calibrex Intelligence Studio">
        <defs><linearGradient id={gid} x1="0" y1="0" x2="1" y2="1"><stop offset="0" stopColor={isOffline ? "#f87171" : "#5b8def"}/><stop offset="1" stopColor={isOffline ? "#7f1d1d" : "#1e3a8a"}/></linearGradient><radialGradient id={sid} cx=".25" cy=".15" r=".9"><stop offset="0" stopColor="#fff" stopOpacity=".22"/><stop offset=".6" stopColor="#fff" stopOpacity="0"/></radialGradient></defs><rect width="512" height="512" rx="120" fill={`url(#${gid})`}/><rect width="512" height="512" rx="120" fill={`url(#${sid})`}/><path d="M330 168a118 118 0 1 0 0 176" fill="none" stroke="#fff" strokeWidth="56" strokeLinecap="round"/><path d="M222 214 L298 256 L222 298 Z" fill="none" stroke="#fff" strokeLinecap="round" strokeLinejoin="round" strokeWidth="14" opacity=".9"/><circle cx="222" cy="214" r="21" fill="#fff"/><circle cx="222" cy="298" r="21" fill="#fff"/><circle cx="298" cy="256" r="27" fill="#fff"/><path d="M298 256 L392 256" fill="none" stroke="#fff" strokeLinecap="round" strokeLinejoin="round" strokeWidth="14" opacity=".9"/><circle cx="392" cy="256" r="17" fill="#fff"/>
      </svg>
    </div>
  );
};

export default CalibrexLogo;
