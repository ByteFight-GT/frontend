'use client'

import AutoscrollCarousel from "@/components/autoscroll-carousel";

const partnersData = ["/georgia_tech.png", "/google.png", "/citadel.png", "/two_sigma.png", "/dropbox.png"];

export default function PartnersAutoscrollCarousel() {
  return (
    <AutoscrollCarousel slides={partnersData}/>
  )
}