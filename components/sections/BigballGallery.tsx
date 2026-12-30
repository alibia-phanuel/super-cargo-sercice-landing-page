import Image from "next/image";

const PHOTOS = [
  { src: "/bigball/bigball-1.jpeg", alt: "Bigball emballé et cerclé, vu de face" },
  { src: "/bigball/bigball-2.jpeg", alt: "Plusieurs Bigball dans l’entrepôt" },
];

export default function BigballGallery() {
  return (
    <div className="mx-auto mt-12 max-w-4xl text-center">
      <h3 className="font-display text-2xl font-bold text-primary">
        À quoi ressemble un Bigball ?
      </h3>
      <div className="mt-6 grid grid-cols-2 gap-3 sm:gap-5">
        {PHOTOS.map((photo) => (
          <div
            key={photo.src}
            className="relative aspect-[3/4] overflow-hidden rounded-2xl border border-border"
          >
            <Image
              src={photo.src}
              alt={photo.alt}
              fill
              sizes="(min-width: 896px) 438px, 50vw"
              className="object-cover transition-transform duration-500 hover:scale-105"
            />
          </div>
        ))}
      </div>
    </div>
  );
}