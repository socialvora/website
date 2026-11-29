import Image from "next/image";

export default function BrandLogo() {
  return (
    <span className="relative block aspect-[4.85] w-[clamp(124px,22vw,194px)] overflow-hidden">
      <Image
        src="/logo.jpg"
        alt="SocialVora"
        width={1600}
        height={600}
        unoptimized
        className="absolute top-1/2 left-1/2 h-auto w-[107%] max-w-none -translate-x-1/2 -translate-y-[46%]"
      />
    </span>
  );
}
