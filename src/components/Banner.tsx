import { getBanner } from "@/lib/content";

export default async function Banner() {
  const banner = await getBanner();
  if (!banner) return null;

  return (
    <div className="bg-grad px-5 py-2.5 text-center text-sm font-medium text-white">
      {banner.text}
      {banner.linkText && banner.linkHref && (
        <a href={banner.linkHref} className="ml-2 font-semibold underline">{banner.linkText}</a>
      )}
    </div>
  );
}
