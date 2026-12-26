import { SectionHeading } from "@/components/ui/SectionHeading";
import { CertificateGallery } from "@/components/interactive/CertificateGallery";

export function Certificates() {
  return (
    <section
      id="certificates"
      className="relative overflow-hidden border-t border-blueprint-border/70 bg-ivory py-20 lg:py-28"
    >
      <div className="relative mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-12">
        <div className="mb-12 flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
          <SectionHeading
            index="03"
            label="Certificates"
            title={
              <>
                Learning beyond the{" "}
                <span className="text-gradient-signature">classroom</span>.
              </>
            }
            description="Verified credentials across machine learning, DevOps AI, engineering management, and computer networking."
          />
          <div className="font-mono text-[11px] uppercase tracking-[0.18em] text-secondary">
            04 Verified Credentials
          </div>
        </div>

        <CertificateGallery />
      </div>
    </section>
  );
}
