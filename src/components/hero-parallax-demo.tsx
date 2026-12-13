"use client";
import React from "react";
import { HeroParallax } from "@/components/ui/hero-parallax";

export default function HeroParallaxDemo({
  onReserveClick,
}: {
  onReserveClick?: () => void;
}) {
  return <HeroParallax products={products} onReserveClick={onReserveClick} />;
}

export const products = [
  {
    title: "Reception & Welcome Desk",
    link: "#visit",
    thumbnail: "/images/salon/reception-front.jpg",
  },
  {
    title: "Main Styling Floor",
    link: "#philosophy",
    thumbnail: "/images/salon/styling-mirrors.jpg",
  },
  {
    title: "Formulation & Care Shelf",
    link: "#services",
    thumbnail: "/images/salon/apothecary-shelf.jpg",
  },
  {
    title: "Wash & Pedicure Suite",
    link: "#philosophy",
    thumbnail: "/images/salon/pedicure-wash.jpg",
  },
  {
    title: "Consultations & Lounge",
    link: "#visit",
    thumbnail: "/images/salon/reception-lounge.jpg",
  },
  {
    title: "Precision Cutting Stations",
    link: "#services",
    thumbnail: "/images/salon/styling-chairs.jpg",
  },
  {
    title: "Facial & Steam Suite",
    link: "#women-services",
    thumbnail: "/images/salon/hero-steamer.jpg",
  },
  {
    title: "Client Waiting Lounge",
    link: "#philosophy",
    thumbnail: "/images/salon/hero-lounge.jpg",
  },
  {
    title: "Wash & Pedicure Suite",
    link: "#philosophy",
    thumbnail: "/images/salon/hero-wash.jpg",
  },
  {
    title: "Concierge & Check-In",
    link: "#visit",
    thumbnail: "/images/salon/reception-lounge.jpg",
  },
  {
    title: "Lit Mirror Stations",
    link: "#services",
    thumbnail: "/images/salon/styling-mirrors.jpg",
  },
  {
    title: "Professional Colour Bar",
    link: "#services",
    thumbnail: "/images/salon/apothecary-shelf.jpg",
  },
  {
    title: "Restorative Spa Corner",
    link: "#philosophy",
    thumbnail: "/images/salon/pedicure-wash.jpg",
  },
  {
    title: "Styling & Blow-Dry Suite",
    link: "#services",
    thumbnail: "/images/salon/styling-chairs.jpg",
  },
  {
    title: "BAHA Reception Desk",
    link: "#visit",
    thumbnail: "/images/salon/reception-front.jpg",
  },
];
