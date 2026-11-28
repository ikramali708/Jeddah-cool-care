// Main brand logo (public/images/logo-square.png, cropped from Mainlogo.png).
// White rounded badge so the artwork reads well on the dark header/footer.
export default function LogoAF({ size = 42 }) {
  return (
    // eslint-disable-next-line @next/next/no-img-element
    <img
      src="/images/logo-square.png"
      width={size}
      height={size}
      alt=""
      aria-hidden="true"
      className="block shrink-0 rounded-[0.8rem] bg-white object-contain"
      style={{ width: size, height: size }}
    />
  );
}
