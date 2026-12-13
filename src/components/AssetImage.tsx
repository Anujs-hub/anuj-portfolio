import { useState, type ImgHTMLAttributes } from 'react'

interface AssetImageProps extends ImgHTMLAttributes<HTMLImageElement> {
  fallbackLabel?: string
}

export function AssetImage({ alt, className = '', fallbackLabel = 'Image unavailable', onError, src, style, width, height, ...props }: AssetImageProps) {
  const [failedSource, setFailedSource] = useState<string | undefined>()
  const source = typeof src === 'string' ? src : undefined

  if (source && failedSource === source) {
    return (
      <span
        role="img"
        aria-label={alt}
        aria-hidden={alt === '' ? true : undefined}
        className={`asset-image-fallback ${className}`}
        style={{ ...style, aspectRatio: width && height ? `${width} / ${height}` : style?.aspectRatio }}
      >
        {fallbackLabel ? <span aria-hidden="true">{fallbackLabel}</span> : <span className="sr-only">{alt}</span>}
      </span>
    )
  }

  return (
    <img
      {...props}
      src={src}
      alt={alt}
      width={width}
      height={height}
      className={className}
      style={style}
      onError={(event) => {
        console.error(`[image] failed to load ${source ?? '(missing source)'}`)
        if (source) setFailedSource(source)
        onError?.(event)
      }}
    />
  )
}
