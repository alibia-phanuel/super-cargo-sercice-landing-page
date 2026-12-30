"use client";

import { ArrowRight, Plane, Ship } from "lucide-react";
import { motion } from "framer-motion";
import Container from "@/components/ui/Container";
import SectionHeading from "@/components/ui/SectionHeading";
import Button from "@/components/ui/Button";
import BigballGallery from "@/components/sections/BigballGallery";
import { PRICING } from "@/lib/constants";

const ICONS = { maritime: Ship, aerien: Plane };

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.12,
      delayChildren: 0.1,
    },
  },
};

const cardVariants = {
  hidden: { opacity: 0, y: 24 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.5, ease: [0.22, 1, 0.36, 1] as const },
  },
};

export default function Pricing() {
  return (
    <section id="tarifs" className="bg-surface py-24">
      <Container>
        <SectionHeading
          eyebrow="Nos tarifs"
          title="Des tarifs clairs pour démarrer votre importation"
          subtitle="Tarifs indicatifs valables pour le Cameroun. Le coût final dépend du produit, du volume et du mode de transport choisi."
        />

        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
          className="mt-14 mx-auto grid max-w-4xl items-start gap-5 md:grid-cols-2"
        >
          {PRICING.map((group) => {
            const Icon = ICONS[group.id];
            return (
              <motion.div
                key={group.id}
                variants={cardVariants}
                className="rounded-2xl border border-border bg-white p-6 shadow-sm sm:p-8"
              >
                <div className="flex items-center gap-4">
                  <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-primary/5 text-primary">
                    <Icon className="h-6 w-6" aria-hidden="true" />
                  </div>
                  <h3 className="font-display text-xl font-bold text-primary">
                    {group.title}
                  </h3>
                </div>

                <ul className="mt-6 divide-y divide-border">
                  {group.items.map((item) => (
                    <li
                      key={item.label}
                      className="flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1 py-4"
                    >
                      <span className="text-sm font-semibold uppercase tracking-wide text-text-muted">
                        {item.label}
                      </span>
                      <span className="font-display text-2xl font-bold text-primary">
                        {item.price}
                        {item.unit && (
                          <span className="text-base font-medium text-text-muted">
                            {" "}
                            {item.unit}
                          </span>
                        )}
                      </span>
                    </li>
                  ))}
                </ul>

                <div className="mt-4 rounded-xl bg-primary/5 p-4">
                  {group.delays.map((delay) => (
                    <p key={delay.label} className="py-1 text-sm text-text-muted">
                      {delay.label} :{" "}
                      <strong className="text-primary">{delay.value}</strong>{" "}
                      après le départ
                    </p>
                  ))}
                </div>
              </motion.div>
            );
          })}
        </motion.div>

        <BigballGallery />

        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.3 }}
          className="mt-10 text-center"
        >
          <Button href="#devis" icon={<ArrowRight className="h-4 w-4" />}>
            Demander un devis personnalisé
          </Button>
        </motion.div>
      </Container>
    </section>
  );
}