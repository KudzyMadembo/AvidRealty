/**
 * Consistent image rendering for cover/contain crops on all screen sizes.
 * Always pairs object-fit with a sized container to avoid stretched/squashed photos.
 */
export default function OptimizedImage({
  src,
  alt = '',
  className = '',
  imgClassName = 'h-full w-full object-cover object-center',
  loading = 'lazy',
  decoding = 'async',
  fetchPriority,
  width,
  height,
  style,
  sizes,
}) {
  if (!src) return null;

  return (
    <img
      src={src}
      alt={alt}
      className={`${imgClassName} ${className}`.trim()}
      loading={loading}
      decoding={decoding}
      fetchPriority={fetchPriority}
      width={width}
      height={height}
      sizes={sizes}
      style={style}
      draggable={false}
    />
  );
}
