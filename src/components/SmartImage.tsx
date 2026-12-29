import { useState } from 'react'
import Icon from './Icon'

type LoadState = 'loading' | 'loaded' | 'error'

export type SmartImageProps = {
  src: string
  alt: string
  className?: string
  loading?: 'lazy' | 'eager'
}

/**
 * Image wrapper that fades in on load and falls back to a patterned
 * placeholder when the remote photo is unavailable.
 */
export function SmartImage({ src, alt, className, loading = 'lazy' }: SmartImageProps) {
  const [state, setState] = useState<LoadState>('loading')

  return (
    <div className={`smart-img${className ? ` ${className}` : ''}`}>
      {state === 'error' ? (
        <div className="smart-img__fallback">
          <Icon name="image" />
        </div>
      ) : (
        <>
          {state === 'loading' && <span className="smart-img__skeleton" />}
          <img
            src={src}
            alt={alt}
            loading={loading}
            onLoad={() => setState('loaded')}
            onError={() => setState('error')}
            className={state === 'loaded' ? 'is-loaded' : undefined}
          />
        </>
      )}
    </div>
  )
}

export default SmartImage
