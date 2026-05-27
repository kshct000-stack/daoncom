import React from "react";
// @ts-ignore
import logoImg from "../assets/images/daon_logo_white_3d_1779677335472.png";

interface LogoProps {
  className?: string;
  isCircle?: boolean;
}

export default function Logo({ className = "w-10 h-10", isCircle = true }: LogoProps) {
  return (
    <div className={`relative inline-block ${className} select-none`}>
      {/* Premium white lighting backdrop that blends the textured paper borders beautifully */}
      <img
        src={logoImg}
        className={`w-full h-full ${isCircle ? "rounded-full" : "rounded-2xl"} object-cover shadow-[0_4px_12px_rgba(0,0,0,0.08)] bg-white transition-all duration-300 hover:scale-[1.06] hover:shadow-[0_6px_20px_rgba(0,0,0,0.12)] border border-gray-100/50`}
        alt="Daon Community 3D Glossy Logo"
        referrerPolicy="no-referrer"
      />
    </div>
  );
}
