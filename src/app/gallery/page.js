import PageHeader from "@/components/common/PageHeader";
import GalleryGrid from "@/components/gallery/GalleryGrid";

export const metadata = {
  title: "Gallery",
  description:
    "A Journey of Excellence — Captured in Every Moment, Framed with Pride.",
};

export default function GalleryPage() {
  return (
    <div className="min-h-screen bg-white text-slate-900">
      <PageHeader
        eyebrow="Moments & Milestones"
        title="Our Gallery"
        crumbs={["Gallery"]}
        description="A Journey of Excellence — Captured in Every Moment, Framed with Pride."
        image="/images/gallery/img_23.webp"
        imagePosition="object-center"
      />

      <section className="py-16 sm:py-24 bg-[#F8F9FC]">
        <GalleryGrid />
      </section>
    </div>
  );
}
