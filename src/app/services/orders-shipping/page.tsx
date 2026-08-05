import type { Metadata } from "next";
import ServicePageTemplate, { type ServicePageData } from "@/components/sections/ServicePageTemplate";
import { breadcrumbLd } from "@/lib/site";
import { images } from "@/lib/images";

export const metadata: Metadata = {
  title: "Oversized Tire & Wheel Freight Operations — Edatix",
  description:
    "Shipping cost analysis and order planning for tire and wheel e-commerce — audit LTL freight billing, recover overcharges, and protect your margins.",
  alternates: { canonical: "/services/orders-shipping" },
};

const data: ServicePageData = {
  serviceId: "freight",
  eyebrow: "Freight & orders",
  heading: "Stop losing money on every shipment.",
  subheading:
    "Tires and wheels are among the most expensive products to ship. We audit your freight spend, find the waste, and help you plan orders so the margin stops bleeding out the back door.",
  heroImage: images.servicesFreight,

  problemHeading: "Shipping is where tire and wheel margins quietly disappear",
  problemPoints: [
    {
      title: "Oversized surcharges eating into every order",
      description:
        "Most carriers apply dimensional weight pricing and oversized surcharges to tires and wheels. Without analysis, these charges accumulate invisibly across thousands of orders.",
    },
    {
      title: "Carrier rules that vary by product and route",
      description:
        "LTL freight rules differ by carrier, zone, and product type. What's the cheapest option for a single tire in California may be wrong for a wheel set shipping to Florida.",
    },
    {
      title: "Order planning based on gut instead of data",
      description:
        "Ordering too much ties up cash and warehouse space. Ordering too little means stockouts on fast-moving SKUs. Without demand data shaping your orders, both outcomes repeat.",
    },
    {
      title: "Free shipping promises that silently destroy margin",
      description:
        "Offering free shipping on tires without understanding the true freight cost per SKU is a margin trap. We've seen sellers consistently lose money on their most popular products.",
    },
  ],

  includedHeading: "Shipping cost analysis and smarter order planning.",
  includedItems: [
    {
      title: "Shipping Cost Analysis",
      description:
        "We audit your historical shipping data, map costs per SKU and carrier, and identify where you're overpaying — then build recommendations to recover that margin.",
      bullets: [
        "Per-SKU freight cost mapping (actual vs. optimal)",
        "Carrier rate benchmarking for tires and wheels",
        "Oversized surcharge identification and reduction opportunities",
        "Free-shipping threshold modeling by product",
        "Zone-based routing analysis",
      ],
    },
    {
      title: "Order Planning Augmentation",
      description:
        "We supplement your buying decisions with data — sales velocity, seasonal demand patterns, supplier lead times — to help you order the right quantities at the right time.",
      bullets: [
        "Sales velocity analysis per SKU",
        "Seasonal demand pattern identification",
        "Reorder point recommendations",
        "Supplier lead time factoring",
        "Overstock and stockout risk flagging",
      ],
    },
  ],

  processHeading: "How we find and close your shipping margin gaps",
  processSteps: [
    {
      title: "Freight Audit",
      description:
        "We pull your shipping history and map every charge — carrier fees, dimensional weight, oversized surcharges, and zone costs — SKU by SKU.",
    },
    {
      title: "Cost Mapping",
      description:
        "We build a clear picture of your actual cost per shipment vs. what's recoverable — identifying the biggest opportunities first.",
    },
    {
      title: "Optimization Plan",
      description:
        "We deliver specific, actionable recommendations: carrier changes, packaging adjustments, threshold pricing, and routing improvements.",
    },
    {
      title: "Ongoing Monitoring",
      description:
        "We track your freight costs over time to ensure the savings hold and flag new patterns as your product mix or carrier rates change.",
    },
  ],

  nicheHeading: "Tire and wheel freight is unlike any other product category.",
  nicheBody:
    "A set of four tires can weigh 80–120 lbs and ship as multiple oversized packages. A set of wheels adds dimensional weight that can push carrier pricing into a completely different rate band. Most e-commerce logistics consultants don't know these rules. We do — because we've analyzed thousands of tire and wheel shipments and know exactly where the charges hide.",
  nicheFacts: [
    {
      label: "LTL freight rules",
      detail:
        "Less-than-truckload freight has specific rules for automotive products. We know which carriers handle tires best and where the rate arbitrage opportunities exist.",
    },
    {
      label: "Dimensional weight pricing",
      detail:
        "Carriers charge based on the larger of actual weight vs. dimensional weight. For wheels especially, dimensional weight almost always wins — and costs more.",
    },
    {
      label: "Oversized surcharges",
      detail:
        "FedEx, UPS, and regional carriers all apply oversized surcharges differently for tires and wheels. We map these per carrier and recommend the lowest compliant option.",
    },
    {
      label: "Free shipping modeling",
      detail:
        "We model the actual margin impact of free-shipping offers per SKU — so you can offer free shipping on products where it makes sense without subsidizing the ones where it doesn't.",
    },
  ],

  resultStat: "$40K+",
  resultStatLabel: "annual freight savings identified for clients",
  resultStory:
    "By auditing carrier rates, routing, packaging configurations, and oversized surcharge patterns for tire and wheel shipments, we've identified over $40,000 in annualized freight savings for clients — money that was quietly leaving with every order.",

  faqItems: [
    {
      question: "What data do you need to do a shipping cost analysis?",
      answer:
        "We typically need 6–12 months of shipping history (order-level export from your carrier or platform), your current carrier rate cards, and your SKU catalog with weights and dimensions. We'll tell you exactly what to pull after the audit call.",
    },
    {
      question: "Do you negotiate carrier rates on our behalf?",
      answer:
        "We provide the analysis and benchmarking data you need to negotiate — including what comparable shippers are paying for similar volumes. Direct negotiation is a service we can discuss for larger accounts.",
    },
    {
      question: "How is order planning augmentation different from demand forecasting software?",
      answer:
        "Software gives you a model. We give you analysis tailored to your specific SKU mix, supplier constraints, and tire/wheel seasonality patterns — and we help you interpret it, not just generate a report.",
    },
    {
      question: "We already have a 3PL. Can you still help?",
      answer:
        "Yes. Most of our shipping analysis work is on the carrier and SKU cost side, which applies whether you're self-fulfilling or using a 3PL. We work with your existing setup.",
    },
  ],

  ctaHeading: "Find out how much your shipping is costing you.",
  ctaSubtext:
    "Book a free audit and we'll show you where your freight margins are leaking — and what it would take to close the gaps.",
};

const breadcrumb = breadcrumbLd([
  { name: "Services", url: "/services" },
  { name: "Orders & Shipping Operations", url: "/services/orders-shipping" },
]);

export default function OrdersShippingPage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumb) }}
      />
      <ServicePageTemplate data={data} />
    </>
  );
}
