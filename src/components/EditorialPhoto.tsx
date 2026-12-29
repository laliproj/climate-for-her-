import { type ReactNode } from 'react';
import { type ImageAsset } from '../data/images';

interface EditorialPhotoProps {
  image: ImageAsset;
  className?: string;
  showCaption?: boolean;
  organicMask?: boolean;
  hoverZoom?: boolean;
}

export function EditorialPhoto({
  image,
  className = '',
  showCaption = false,
  organicMask = false,
  hoverZoom = true,
}: EditorialPhotoProps) {
  return (
    <figure className={`group ${className}`}>
      <div
        className={`overflow-hidden bg-[#E5DFD3] ${image.aspectRatio}`}
        style={
          organicMask
            ? { borderRadius: '48% 52% 44% 56% / 42% 46% 54% 58%' }
            : undefined
        }
      >
        <img
          src={image.src}
          alt={image.alt}
          loading="lazy"
          style={{ objectPosition: image.focalPoint }}
          className={`h-full w-full object-cover ${
            hoverZoom
              ? 'transition-transform duration-700 ease-out group-hover:scale-[1.03]'
              : ''
          }`}
        />
      </div>
      {showCaption && (image.caption || image.location || image.attribution) && (
        <figcaption className="mt-3 flex flex-wrap items-center justify-between gap-2 text-xs text-[#6E8577]">
          <span>{image.caption}</span>
          {image.location && (
            <span className="font-medium uppercase tracking-[0.14em] text-[#1B3B2B]">
              {image.location}
            </span>
          )}
        </figcaption>
      )}
    </figure>
  );
}

interface LayeredPhotoCompositionProps {
  primary: ImageAsset;
  secondary: ImageAsset;
  className?: string;
}

export function LayeredPhotoComposition({
  primary,
  secondary,
  className = '',
}: LayeredPhotoCompositionProps) {
  return (
    <div className={`relative pb-10 sm:pb-16 ${className}`}>
      <div className="w-full sm:w-[85%]">
        <EditorialPhoto image={primary} showCaption />
      </div>
      <div className="mt-6 w-3/4 border-4 border-[#F9F7F2] bg-[#F9F7F2] sm:absolute sm:right-0 sm:bottom-0 sm:mt-0 sm:w-[48%]">
        <EditorialPhoto image={secondary} showCaption />
      </div>
    </div>
  );
}

interface FullBleedPhotoSectionProps {
  image: ImageAsset;
  children: ReactNode;
  className?: string;
}

export function FullBleedPhotoSection({
  image,
  children,
  className = '',
}: FullBleedPhotoSectionProps) {
  return (
    <section className={`relative overflow-hidden bg-[#14221B] text-[#F9F7F2] ${className}`}>
      <img
        src={image.src}
        alt={image.alt}
        loading="lazy"
        style={{ objectPosition: image.focalPoint }}
        className="absolute inset-0 h-full w-full object-cover opacity-35"
      />
      <div
        aria-hidden="true"
        className="absolute inset-0 bg-gradient-to-r from-[#0E1E16]/90 via-[#14221B]/75 to-[#14221B]/55"
      />
      <div className="relative z-10">{children}</div>
    </section>
  );
}
