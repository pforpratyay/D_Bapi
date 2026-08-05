const FoodImage = ({ alt, className = '', imageClassName = '', src }) => {
  return (
    <div className={['overflow-hidden rounded-lg bg-surface-container-high', className].join(' ')}>
      <img
        alt={alt}
        className={['h-full w-full object-cover transition-transform duration-700', imageClassName].join(
          ' ',
        )}
        loading="lazy"
        src={src}
      />
    </div>
  )
}

export default FoodImage
