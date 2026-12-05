import Image from 'next/image';
import type { CSSProperties } from 'react';
import type { GalleryImage } from '@/types';
import { cn } from '@/lib/cn';

/**
 * Minimal CSS-only phone frame: thin warm-grey border, proportional radius, no fake notch.
 * The frame takes the screenshot's own aspect ratio, so real captures of any height are
 * never cropped sideways. Size it with a height (covers, gallery) or a width.
 */
export function DeviceFrame({
  image,
  alt,
  sizes,
  className,
  style,
  priority,
}: {
  image: GalleryImage;
  alt: string;
  sizes: string;
  className?: string;
  style?: CSSProperties;
  priority?: boolean;
}) {
  // Screen + bezel: the bezel adds ~6.4% to the width and ~3% to the height.
  const ratio = (image.width * 1.064) / (image.height * 1.03);
  return (
    <div
      style={{ aspectRatio: ratio, ...style }}
      className={cn(
        'relative overflow-hidden rounded-[11%/5.1%] border border-[var(--c-device)] bg-[#0c0c0c] shadow-[0_30px_60px_-30px_rgba(0,0,0,0.6)]',
        className,
      )}
    >
      {/* Inset in % of the frame itself, so the bezel scales with the phone. */}
      <div className="absolute inset-x-[3.2%] inset-y-[1.48%] overflow-hidden rounded-[8.5%/3.9%] bg-[#151515]">
        <Image src={image.src} alt={alt} fill sizes={sizes} priority={priority} className="object-cover object-top" />
      </div>
    </div>
  );
}

/** A mobile screenshot: wrapped in our frame, or shown as-is when the capture has its own frame. */
export function PhoneShot(props: Parameters<typeof DeviceFrame>[0]) {
  const { image, alt, sizes, className, style, priority } = props;
  if (!image.framed) return <DeviceFrame {...props} />;
  return (
    <div style={{ aspectRatio: image.width / image.height, ...style }} className={cn('relative', className)}>
      <Image src={image.src} alt={alt} fill sizes={sizes} priority={priority} className="object-contain drop-shadow-[0_30px_40px_rgba(0,0,0,0.45)]" />
    </div>
  );
}
