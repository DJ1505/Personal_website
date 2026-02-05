"use client"

import { useEffect, useRef } from "react"
import Image from "next/image"
import Link from "next/link"
import { Header } from "@/components/header"
import { Hero } from "@/components/hero"
import { Highlights } from "@/components/highlights"
import { Services } from "@/components/services"
import { Stats } from "@/components/stats"
import { OffersCracked } from "@/components/offers-cracked"
import { WorkedWith } from "@/components/worked-with"
import { Works } from "@/components/works"
import { Experience } from "@/components/experience"
import { Education } from "@/components/education"
import { Testimonials } from "@/components/testimonials"
import { Contact } from "@/components/contact"
import { Resume } from "@/components/resume"
import { Footer } from "@/components/footer"

export default function Home() {
  useEffect(() => {
    const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches

    if (!prefersReducedMotion) {
      const observer = new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            if (entry.isIntersecting) {
              entry.target.classList.add("in-view")
              observer.unobserve(entry.target)
            }
          })
        },
        { rootMargin: "0px 0px -8% 0px", threshold: 0.05 }
      )

      document.querySelectorAll(".animate-on-scroll, .animate-scale-in, .hero-profile-wrap").forEach((el) => {
        observer.observe(el)
      })

      return () => observer.disconnect()
    } else {
      document.querySelectorAll(".animate-on-scroll, .animate-scale-in, .hero-profile-wrap").forEach((el) => {
        el.classList.add("in-view")
      })
    }
  }, [])

  return (
    <>
      <a href="#main" className="skip-link">
        Skip to content
      </a>
      <Header />
      <main id="main">
        <Hero />
        <Highlights />
        <Services />
        <Stats />
        <OffersCracked />
        <WorkedWith />
        <Works />
        <Experience />
        <Education />
        <Testimonials />
        <Contact />
        <Resume />
      </main>
      <Footer />
    </>
  )
}
