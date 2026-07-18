import type { Metadata } from "next";
import "./rmc.css";
import { products } from "@/content/products";
import { RmcClient } from "./RmcClient";

// SEO metadata preserved from the previous implementation.
export const metadata: Metadata = {
  title: "Ready Mixed Concrete",
  description:
    "RDC manufactures and supplies concrete mixes designed in well-equipped laboratories to comply with Indian Standards — including 18+ specialty concrete solutions.",
};

const benefits = [
  { title: "Assured quality", body: "Mixes designed to Indian Standards and produced in fully computerised, QCI-certified plants." },
  { title: "Solution diversity", body: "A specialty solution for nearly every application — from self-compacting to acid-resistant concrete." },
  { title: "Superior service", body: "Timely delivery, site surveys, trained pumping crews and end-to-end technical support." },
  { title: "Cost & pollution savings", body: "Off-site batching reduces waste, on-site dust and pollution while controlling cost." },
];

export default function ReadyMixedConcretePage() {
  // Structured data for the product line.
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "ItemList",
    name: "RDC Ready-Mixed Concrete Solutions",
    itemListElement: products.map((p, i) => ({
      "@type": "ListItem",
      position: i + 1,
      item: { "@type": "Product", name: p.name, description: p.description, brand: "RDC Concrete" },
    })),
  };

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />

      {/*
        SSR-accessible content: real HTML for SEO and screen readers, present in
        the document regardless of JS. The immersive client renders over it. It
        is visually hidden but fully in the accessibility tree and crawlable
        (not display:none), satisfying "text content remains real HTML".
      */}
      <div className="sr-only">
        <h1>Ready Mixed Concrete, engineered for every application</h1>
        <p>
          RDC manufactures and supplies concrete designed in well-equipped
          laboratories, in compliance with Indian Standards — backed by a
          portfolio of specialty solutions for the most demanding projects.
        </p>
        <h2>Why ready-mixed concrete</h2>
        <ul>
          {benefits.map((b) => (
            <li key={b.title}>
              <strong>{b.title}:</strong> {b.body}
            </li>
          ))}
        </ul>
        <h2>Our special concrete solutions</h2>
        <ul>
          {products.map((p) => (
            <li key={p.slug}>
              <h3>{p.name}</h3>
              <p>{p.tagline}</p>
              <p>{p.description}</p>
            </li>
          ))}
        </ul>
      </div>

      <RmcClient />
    </>
  );
}
