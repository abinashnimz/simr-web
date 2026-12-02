"use client";

import Link from "next/link";
import {motion} from "framer-motion";

// Importing icons from UI index
import {
  ExIconFacebook,
  ExIconInstagram,
  ExIconTwitter,
  ExIconYoutube,
  ExIconTiktok,
  ExIconDiscord,
  ExIconTwitch,
} from "@/app/(components)/ui";
import Logo from "@/app/(components)/Logo";
import { useConsent } from "@/app/(components)/consent/ConsentProvider";

export default function Footer() {
  const currentYear = new Date().getFullYear();
  const { openPreferences } = useConsent();
  
  const NAV_LINKS: Record<string, { name: string; href?: string; onClick?: () => void }[]> = {
    EXPLORE: [
      {name: "Tournaments", href: ""},
      {name: "Leaderboard", href: "/leaderboard"},
      {name: "FAQ", href: ""}
    ],
    POLICIES: [
      {name: "Privacy Policy", href: "/privacy-policy"},
      {name: "Terms & Conditions", href: "/terms-conditions"},
      {name: "Cookie Settings", onClick: openPreferences},
      {name: "Change Log", href: ""},
    ],
    ABOUT: [
      {name: "Our Partners", href: "/ourpartner"},
      {name: "Contact Us", href: "mailto:support@xesports.pro"},
      {name: "Media Kit", href: ""},
    ],
  };
  
  const VISIT_US_LOCATIONS = [
    {name: "Virgin Megastore - Dubai Mall, Level-1, Dubai, UAE", href: "https://maps.app.goo.gl/hEaWiAhirFyVUmew7"},
    {name: "Virgin Megastore - City Center Bahrain, Level-1, Manama, Bahrain", href: "https://maps.app.goo.gl/HqQNFcAS1u2nM6LR7"},
    {name: "Virgin Megastore - Villagio Mall, Ground Floor, Qatar", href: "https://maps.app.goo.gl/QyGc953TCEHNvg3Z6"}
  ];
  
  const SOCIAL_LINKS = [
    {icon: <ExIconFacebook className="w-5 h-5"/>, href: "https://www.facebook.com/SIMR.gg/"},
    {icon: <ExIconTwitch className="w-5 h-5"/>, href: "https://www.twitch.tv/simrofficial"},
    {icon: <ExIconDiscord className="w-5 h-5"/>, href: "https://discord.com/users/1465660997032480820"},
    {icon: <ExIconInstagram className="w-5 h-5"/>, href: "https://www.instagram.com/simr.gg/"},
    {icon: <ExIconTwitter className="w-5 h-5"/>, href: "https://x.com/simr_gg"},
    {icon: <ExIconYoutube className="w-5 h-5"/>, href: "https://www.youtube.com/@simr_gg"},
    {icon: <ExIconTiktok className="w-5 h-5"/>, href: "https://www.tiktok.com/@simr.gg"},
  ];
  
  return (
    <footer className="text-white">
      {/* Top Section */}
      <div className="bg-linear-to-b from-[#0F1424] to-[#0A0E1A]">
        <div className="max-w-9/10 mx-auto py-12">
          
          {/* Desktop Layout */}
          <div className="hidden sm:block">
            <div className="grid grid-cols-[3fr_1fr_1fr_1fr] gap-x-12 mb-10">
              <div className="flex">
                <Logo/>
              </div>
              
              {Object.entries(NAV_LINKS).map(([heading, links]) => (
                <div key={heading}>
                  <h4 className="text-sm font-semibold mb-3 uppercase tracking-wide">
                    {heading}
                  </h4>
                  <ul className="space-y-2">
                    {links.map((link) => (
                      <li key={link.name}>
                        {link.onClick ? (
                          <button
                            type="button"
                            onClick={link.onClick}
                            className="text-[#CFCFCF] text-sm hover:text-white transition-colors cursor-pointer text-left"
                          >
                            {link.name}
                          </button>
                        ) : link.href ? (
                          <Link
                            href={link.href}
                            className="text-[#CFCFCF] text-sm hover:text-white transition-colors"
                          >
                            {link.name}
                          </Link>
                        ) : (
                          <span className="text-white/30 text-sm cursor-not-allowed select-none">
                            {link.name}
                          </span>
                        )}
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
            
            {/* Visit Us Section - Desktop */}
            {/* <div className="border-t border-white/10 pt-8">
              <h4 className="text-sm font-semibold mb-4 uppercase tracking-wide text-center">
                VISIT US
              </h4>
              <div className="flex flex-wrap justify-center gap-x-8 gap-y-3">
                {VISIT_US_LOCATIONS.map((location, index) => (
                  location.href ? (
                    <Link
                      key={index}
                      href={location.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex items-start gap-2 text-[#CFCFCF] text-sm hover:text-white transition-colors group"
                    >
                      <MapPin className="w-4 h-4 mt-0.5 shrink-0 group-hover:text-[#FE1801] transition-colors" />
                      <span>{location.name}</span>
                    </Link>
                  ) : (
                    <div
                      key={index}
                      className="flex items-start gap-2 text-white/30 text-sm cursor-not-allowed select-none"
                    >
                      <MapPin className="w-4 h-4 mt-0.5 shrink-0" />
                      <span>{location.name}</span>
                    </div>
                  )
                ))}
              </div>
            </div> */}
          </div>
          
          {/* Mobile Layout */}
          <div className="sm:hidden flex flex-col items-start">
            <Logo/>
            
            <div className="grid grid-cols-3 gap-y-6 gap-x-4 w-full mb-8 px-2">
              {Object.entries(NAV_LINKS).map(([heading, links]) => (
                <div key={heading}>
                  <h4 className="text-[12px] font-semibold mb-2 uppercase tracking-wide">
                    {heading}
                  </h4>
                  <ul className="space-y-1.5">
                    {links.map((link) => (
                      <li key={link.name}>
                        {link.onClick ? (
                          <button
                            type="button"
                            onClick={link.onClick}
                            className="text-[#CFCFCF] text-[11px] md:text-[13px] hover:text-white transition-colors cursor-pointer text-left"
                          >
                            {link.name}
                          </button>
                        ) : link.href ? (
                          <Link
                            href={link.href}
                            className="text-[#CFCFCF] text-[11px] md:text-[13px] hover:text-white transition-colors"
                          >
                            {link.name}
                          </Link>
                        ) : (
                          <span className="text-white/30 text-[11px] md:text-[13px] cursor-not-allowed select-none">
                            {link.name}
                          </span>
                        )}
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
            
            {/* Visit Us Section - Mobile */}
            {/* <div className="border-t border-white/10 pt-6 w-full">
              <h4 className="text-[12px] font-semibold mb-3 uppercase tracking-wide text-center">
                VISIT US
              </h4>
              <div className="flex flex-col gap-3 items-center justify-center">
                {VISIT_US_LOCATIONS.map((location, index) => (
                  location.href ? (
                    <Link
                      key={index}
                      href={location.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex flex-col items-center gap-1.5 text-[#CFCFCF] text-[13px] hover:text-white transition-colors group"
                    >
                      <MapPin className="w-4 h-4 shrink-0 group-hover:text-[#FE1801] transition-colors" />
                      <span className="text-center">{location.name}</span>
                    </Link>
                  ) : (
                    <div
                      key={index}
                      className="flex flex-col items-center gap-1.5 text-white/30 text-[13px] cursor-not-allowed select-none"
                    >
                      <MapPin className="w-4 h-4 shrink-0" />
                      <span className="text-center">{location.name}</span>
                    </div>
                  )
                ))}
              </div>
            </div> */}
          </div>
        
        </div>
      </div>
      
      {/* Bottom Bar */}
      <div className="bg-[#080B14]">
        <div className="
          max-w-9/10 mx-auto
          flex flex-col md:flex-row
          justify-between items-start md:items-center
          gap-6 px-6 sm:px-10 lg:px-0 py-5
        ">
          <p className="text-[#CFCFCF] text-sm">
            © {currentYear} - SIMR - All rights reserved.
          </p>
          
          <div className="flex gap-6">
            {SOCIAL_LINKS.map(({icon, href}, i) => (
              <motion.a
                key={i}
                href={href}
                target="_blank"
                rel="noopener noreferrer"
                className="text-[#CFCFCF] hover:text-[#FE1801] transition-colors"
                whileHover={{scale: 1.15}}
                transition={{duration: 0.2}}
              >
                {icon}
              </motion.a>
            ))}
          </div>
        
        </div>
      </div>
    </footer>
  );
}