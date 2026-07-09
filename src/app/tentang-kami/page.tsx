import type { Metadata } from "next";
import { CalendarCheck, Target, Telescope } from "lucide-react";

import { SectionContainer } from "@/components/common/section-container";
import { SectionTitle } from "@/components/common/section-title";
import { CtaSection } from "@/components/common/cta-section";
import { GroutDivider } from "@/components/common/grout-divider";
import { COMPANY_PROFILE } from "@/data/company";
import { COMPANY_STATS } from "@/data/stats";
import { buildMetadata } from "@/lib/metadata";

export const metadata: Metadata = buildMetadata({
  title: "Tentang Kami",
  description:
    "Mengenal CeramicPro Indonesia — perusahaan jasa pemasangan dan perbaikan keramik berpengalaman sejak 2014, melayani rumah tinggal hingga proyek developer skala besar.",
  path: "/tentang-kami",
});

export default function TentangKamiPage() {
  return (
    <>
      <section className="bg-tile-grid-dark bg-neutral-950">
        <SectionContainer className="py-16 md:py-20" as="div">
          <div className="mx-auto max-w-3xl text-center">
            <span className="text-primary-300 inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/5 px-4 py-1.5 text-xs font-semibold">
              Berdiri sejak {COMPANY_PROFILE.foundedYear}
            </span>
            <h1 className="font-display mt-5 text-3xl font-bold text-balance text-white sm:text-4xl md:text-5xl">
              Mitra Keramik yang Mengutamakan Presisi & Kepercayaan
            </h1>
            <p className="mx-auto mt-5 max-w-2xl text-balance text-neutral-300">
              {COMPANY_PROFILE.about}
            </p>
          </div>
        </SectionContainer>
      </section>

      <SectionContainer>
        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2">
          <div className="rounded-xl border border-neutral-200 bg-white p-8 shadow-[var(--shadow-elegant)]">
            <div className="bg-primary-50 text-primary-600 flex h-11 w-11 items-center justify-center rounded-lg">
              <Target className="h-5 w-5" />
            </div>
            <h2 className="font-display mt-4 text-xl font-semibold text-neutral-900">
              Misi
            </h2>
            <p className="mt-2 text-sm leading-relaxed text-neutral-500">
              {COMPANY_PROFILE.mission}
            </p>
          </div>
          <div className="rounded-xl border border-neutral-200 bg-white p-8 shadow-[var(--shadow-elegant)]">
            <div className="bg-primary-50 text-primary-600 flex h-11 w-11 items-center justify-center rounded-lg">
              <Telescope className="h-5 w-5" />
            </div>
            <h2 className="font-display mt-4 text-xl font-semibold text-neutral-900">
              Visi
            </h2>
            <p className="mt-2 text-sm leading-relaxed text-neutral-500">
              {COMPANY_PROFILE.vision}
            </p>
          </div>
        </div>
      </SectionContainer>

      <GroutDivider />

      <SectionContainer className="bg-neutral-50">
        <SectionTitle
          eyebrow="Nilai Kami"
          title="Prinsip yang Kami Pegang di Setiap Proyek"
        />
        <div className="mt-12 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {COMPANY_PROFILE.values.map((value) => (
            <div
              key={value.title}
              className="rounded-xl border border-neutral-200 bg-white p-6 shadow-[var(--shadow-elegant)]"
            >
              <h3 className="font-display text-base font-semibold text-neutral-900">
                {value.title}
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-neutral-500">
                {value.description}
              </p>
            </div>
          ))}
        </div>
      </SectionContainer>

      <SectionContainer>
        <SectionTitle eyebrow="Tim Kami" title="Orang-Orang di Balik Setiap Proyek" />
        <div className="mt-12 grid grid-cols-2 gap-5 sm:grid-cols-4">
          {COMPANY_PROFILE.team.map((member) => (
            <div key={member.name} className="text-center">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={member.avatar}
                alt={member.name}
                className="mx-auto h-24 w-24 rounded-full object-cover shadow-[var(--shadow-elegant)]"
              />
              <p className="font-display mt-4 text-sm font-semibold text-neutral-900">
                {member.name}
              </p>
              <p className="text-xs text-neutral-500">{member.role}</p>
            </div>
          ))}
        </div>
      </SectionContainer>

      <GroutDivider />

      <SectionContainer className="bg-neutral-50">
        <div className="mx-auto max-w-3xl">
          <SectionTitle
            eyebrow="Kredibilitas"
            title="Sertifikasi & Legalitas"
            align="left"
          />
          <ul className="mt-8 space-y-4">
            {COMPANY_PROFILE.certifications.map((cert) => (
              <li key={cert} className="flex items-start gap-3 text-sm text-neutral-600">
                <CalendarCheck className="text-primary-600 mt-0.5 h-5 w-5 shrink-0" />
                {cert}
              </li>
            ))}
          </ul>
        </div>
      </SectionContainer>

      <SectionContainer className="pt-0">
        <div className="grid grid-cols-2 gap-4 rounded-xl border border-neutral-200 bg-white p-8 shadow-[var(--shadow-elegant)] sm:grid-cols-4">
          {COMPANY_STATS.map((stat) => {
            const Icon = stat.icon;
            return (
              <div key={stat.id} className="text-center">
                <Icon className="text-primary-600 mx-auto h-5 w-5" />
                <p className="mt-2 font-mono text-2xl font-bold text-neutral-900">
                  {stat.value.toLocaleString("id-ID")}
                  {stat.suffix}
                </p>
                <p className="mt-1 text-xs text-neutral-500">{stat.label}</p>
              </div>
            );
          })}
        </div>
      </SectionContainer>

      <CtaSection
        title="Ingin Tahu Lebih Lanjut Tentang Kami?"
        description="Hubungi tim kami untuk konsultasi kebutuhan proyek Anda, dari skala rumah tinggal hingga developer."
      />
    </>
  );
}
