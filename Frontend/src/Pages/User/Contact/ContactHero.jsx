export default function ContactHero({ image, title, subtitle }) {
  return (
    <section className="relative w-full h-[300px] sm:h-[360px] lg:h-[500px] overflow-hidden bg-[#0F1B33]">
      <img
        className="absolute inset-0 size-full object-cover object-[45%_40%] lg:object-[center_35%]"
        alt=""
        src={image}
      />
      <div className="absolute inset-0 bg-gradient-to-b from-[#091226]/45 to-[#091226]/75" />

      <div className="relative h-full flex flex-col items-center justify-center text-center px-[20px] sm:px-[24px] gap-[16px] sm:gap-[20px]">
        <h1 className="text-[28px] sm:text-[36px] lg:text-[40px] leading-[1.1] font-bold tracking-[-0.02em] text-white">
          {title}
        </h1>
        <p className="max-w-[310px] sm:max-w-[560px] text-[15px] sm:text-[17px] lg:text-[20px] leading-[1.45] text-[#CBD5E1]">
          {subtitle}
        </p>
      </div>
    </section>
  );
}
