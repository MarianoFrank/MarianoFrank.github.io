const getImageSrcSet = (imageName) => {
    const base = import.meta.env.BASE_URL + `media`;
    return {
        avif: `${base}${imageName}.avif`,
        webp: `${base}${imageName}.webp`,
        jpeg: `${base}${imageName}.jpeg`
    };
};

const Picture = ({ className, imageName, alt = "Imagen proyecto" }) => {
    const { avif, webp, jpeg } = getImageSrcSet(imageName);

    return (
        <picture className="block w-full h-full">
            {avif && <source srcSet={avif} type="image/avif" />}
            {webp && <source srcSet={webp} type="image/webp" />}
            <img
                className={`object-cover object-center ${className}`}
                src={jpeg}
                alt={alt}
                width="640"
                height="360"
                loading="lazy"
                decoding="async"
            />
        </picture>
    );
};

export default Picture;
