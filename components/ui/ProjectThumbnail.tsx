import Image from "next/image";
import ImagePlaceholder from "./ImagePlaceholder";

type ProjectThumbnailProps = {
  src?: string;
  alt: string;
  label: string;
  sizes?: string;
};

/**
 * Real screenshot when a project has one, otherwise the placeholder box.
 * Must be rendered inside a `relative`, sized wrapper — the image fills it.
 */
export default function ProjectThumbnail({ src, alt, label, sizes = "100vw" }: ProjectThumbnailProps) {
  if (!src) return <ImagePlaceholder label={label} />;
  return <Image src={src} alt={alt} fill sizes={sizes} className="object-cover" />;
}
