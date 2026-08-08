const FoodImage = ({ alt, className = '', imageClassName = '', src }) => {
  return (
    <div className={['overflow-hidden rounded-lg bg-surface-container-high', className].join(' ')}>
      <img
        alt={alt}
        className={[
          'img-hd h-full w-full object-cover transition-transform duration-700 ease-out',
          imageClassName,
        ].join(' ')}
        decoding="async"
        loading="lazy"
        src={src}
      />
    </div>
  )
}

export default FoodImage
