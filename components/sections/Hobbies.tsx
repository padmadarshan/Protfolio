import { SectionHeading } from "@/components/ui/SectionHeading";
import { EditingTimeline } from "@/components/interactive/EditingTimeline";
import { SketchReveal } from "@/components/interactive/SketchReveal";
import { HobbyMedia } from "@/components/interactive/HobbyMedia";

export function Hobbies() {
  return (
    <section
      id="hobbies"
      className="relative overflow-hidden border-t border-blueprint-border/70 bg-[#F4F3FA] py-20 lg:py-28"
    >
      <div className="relative mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-12">
        <SectionHeading
          index="06"
          label="Hobbies"
          title={
            <>
              Beyond the{" "}
              <span className="text-gradient-signature">code</span>.
            </>
          }
          description="When I'm away from the keyboard, I create through motion and pencil strokes."
        />

        <div className="relative mt-12 grid grid-cols-1 gap-8 lg:grid-cols-2 lg:gap-10">
          <EditingTimeline />

          {/* Signature connector glyph between motion curve and pencil stroke */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute left-1/2 top-1/2 z-10 hidden h-12 w-12 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full border border-indigo-brand/40 bg-ivory shadow-md lg:flex"
          >
            <svg viewBox="0 0 28 28" className="h-6 w-6" fill="none">
              <path
                d="M4 20 C10 20, 10 8, 16 10 C20 11, 20 6, 24 6"
                stroke="#515ADA"
                strokeWidth="2"
                strokeLinecap="round"
              />
            </svg>
          </div>

          <SketchReveal />
        </div>
        <HobbyMedia />
      </div>
    </section>
  );
}
