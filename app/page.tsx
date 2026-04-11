import { HomeProblemSolution } from "@/components/home-problem-solution"
import { AudienceRouterSection } from "@/components/sections/audience-router-section"
import { HomeSocialProof } from "@/components/sections/home-social-proof"
import { HomeOurStoryTeamPreview } from "@/components/sections/home-our-story-team-preview"
import { HomeResearchCommunity } from "@/components/sections/home-research-community"
import { HomeCtaFooter } from "@/components/sections/home-cta-footer"
import { HeroSection } from "@/components/hero-section"

export default function Page() {
  return (
    <main>
      {/* Home Hero — Story 2.1 */}
      <div className="bg-gradient-to-b from-background to-muted/30 py-4 md:py-8 lg:py-8">
        <HeroSection
          title="Better Patient Outcomes Through Connected Care"
          subtitle="Every day, Conference.care helps healthcare practitioners collaborate more effectively through case conferencing — improving care, boosting revenue, and saving time. Completely free for GPs and specialists."
          primaryCta={{ label: "Sign Up Free", href: "/signup" }}
          secondaryCta={{ label: "Book a Demo", href: "/contact" }}
          alignment="center"
        />
      </div>

      {/* Animated visual placeholder — Story 2.1, Task 4 */}
      <section className="py-8 md:py-12">
        <div className="container mx-auto px-4 md:px-6">
          <div className="animate-in fade-in h-48 md:h-64 lg:h-80 max-w-4xl mx-auto bg-muted rounded-xl flex items-center justify-center">
            <p className="text-muted-foreground text-sm">
              Animated visual placeholder
            </p>
          </div>
        </div>
      </section>

      {/* Audience Router — Story 2.2 */}
      <AudienceRouterSection />

      {/* Problem & Solution — Story 2.3 */}
      <HomeProblemSolution />

      {/* Social Proof — Story 2.4 */}
      <HomeSocialProof />

      {/* Our Story & Team Preview — Story 2.5 */}
      <HomeOurStoryTeamPreview />

      {/* Research & Community — Story 2.6 */}
      <HomeResearchCommunity />

      {/* CTA & Footer Integration — Story 2.7 */}
      <HomeCtaFooter />
    </main>
  )
}
