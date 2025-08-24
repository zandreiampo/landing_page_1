"use client"

import Image from "next/image";
import Button from "@/components/Button";
import { AnimatePresence, motion } from "framer-motion";

import logoImage from "@/assets/images/logo.svg";
import menuImage from "@/assets/images/menu.svg";
import { useState } from "react";
import { twMerge } from "tailwind-merge";

const navLinks = [
  { label: "Home", href: "#Home" },
  { label: "Features", href: "#Features" },
  { label: "Integrations", href: "#Integrations" },
  { label: "FAQs", href: "#FAQs" },
];

export default function Navbar() {

  const [isOpen, setIsOpen] = useState(false);

  return (
    <section id="#Home" className="py-8 
                        fixed
                        w-full 
                        top-0
                        z-50">
      <div className="container max-5xl ">

        <div className="border border-white/15 rounded-[27px] lg:rounded-full bg-neutral-900/70 backdrop-blur">
        <div
          className="grid 
                        grid-cols-2 lg:grid-cols-3
                        items-center
                        p-2
                        px-4 md:pr-6">

          <div>
            <Image src={logoImage} alt="Layers logo" className="h-9 md:h-auto w-auto" />
          </div>

          <div className="lg:flex justify-center items-center hidden">
            <nav className="flex gap-6 font-medium">
              {navLinks.map(link => (
                <a href={link.href} key={link.label}>{link.label}</a>
              ))}
            </nav>
          </div>

          <div className="flex justify-end gap-4">
            <svg
              xmlns="http://www.w3.org/2000/svg"
              width="24"
              height="24"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
              className="feather feather-menu lg:hidden cursor-pointer"
              onClick={() => setIsOpen(!isOpen)}
            >
              <line x1="3" y1="12" x2="21" y2="12" className={twMerge("transition", isOpen && 'opacity-0')}></line>
              <line x1="3" y1="6" x2="21" y2="6" className={twMerge("origin-left transition",isOpen && 'rotate-45 -translate-y-1')}></line>
              <line x1="3" y1="18" x2="21" y2="18" className={twMerge("origin-left transition", isOpen && '-rotate-45 translate-y-1')}></line>
            </svg>

            <Button variant="secondary" className="hidden lg:inline-flex items-center">Login</Button>
            <Button variant="primary" className="hidden lg:inline-flex items-center">Sign Up</Button>
          </div>

        </div>

        <AnimatePresence>
        {isOpen && (
          <motion.div initial={{height: 0}}
                      animate={{height: "auto"}}
                      exit={{height: 0}}
                      className="overflow-hidden lg:hidden">
            
            <div className="flex 
                                flex-col 
                                items-center 
                                gap-4 py-4
                                overflow-hidden
                                pb-6">
            {navLinks.map(link =>(
              <a href={link.href} key={link.label}>
                {link.label}
              </a>
            ))}

            <Button variant="primary">Log in</Button>
            <Button variant="secondary">Sign Up</Button>
            </div>
          </motion.div>
        )}
        </AnimatePresence>

        </div>
      </div>
    </section>
  );
}
