type MediaSlotProps = {
  label: string;
  src?: string;
  alt?: string;
  /** Ancho, proporción y posición los decide quien lo usa. */
  className?: string;
};

// Imagen real si hay `src`; si no, un hueco con el nombre de lo que irá ahí.
export default function MediaSlot({
  label,
  src,
  alt = '',
  className = '',
}: MediaSlotProps) {
  return (
    <div
      className={`flex items-center justify-center overflow-hidden bg-(--slot) text-(--muted) text-(length:--text-meta) [transition:var(--theme-transition)] ${className}`}
    >
      {src ? (
        <img src={src} alt={alt} className='size-full object-cover' />
      ) : (
        label
      )}
    </div>
  );
}
