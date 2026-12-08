export default function About() {
    return (
        <section
            aria-label="About and engineering focus"
            className="site-container section-space"
        >
            <div className="grid gap-10 lg:grid-cols-[0.95fr_1.05fr] lg:items-start lg:gap-14">
                <div className="lg:sticky lg:top-24">
                    <h2 className="font-display text-[clamp(34px,4.5vw,56px)] font-nomral text-[#191b1c]">
                        Crafting Thoughtful Designs
                    </h2>
                </div>

                <div className="space-y-8">
                    <p className="text-xl leading-relaxed text-[#191b1c] md:text-2xl">
                        Hey, I&apos;m Sujal Stha, a frontend developer focused on building
                        clear, responsive, and visually refined web experiences.
                    </p>

                    <p className="text-base leading-relaxed text-[#5f6870]">
                        With a strong focus on layout structure and user flow, I build
                        interfaces that stay easy to navigate and dependable in production.
                        From multi-page storefronts and API-driven travel platforms to
                        interactive landing concepts, I bridge visual craft and maintainable
                        React architecture.
                    </p>

                    <p className="text-base leading-relaxed text-[#5f6870]">
                        Every project starts with clean component boundaries, predictable
                        spacing, and accessible interactive states—so products feel calm,
                        fast, and cohesive across every screen size.
                    </p>


                </div>
            </div>
        </section>
    );
}
