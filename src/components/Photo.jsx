import { useState } from 'react'

// Exibe uma imagem; se `src` estiver vazio ou falhar ao carregar,
// mostra um placeholder (iniciais ou ícone). Assim o layout fica
// pronto e basta adicionar os arquivos em /public/images depois.
export default function Photo({ src, alt, initials, className = '', children }) {
  const [error, setError] = useState(false)
  const showImage = src && !error

  return (
    <div className={`photo ${showImage ? '' : 'photo--empty'} ${className}`}>
      {showImage ? (
        <img src={src} alt={alt} loading="lazy" onError={() => setError(true)} />
      ) : (
        <span className="photo__placeholder">{children || initials}</span>
      )}
    </div>
  )
}
