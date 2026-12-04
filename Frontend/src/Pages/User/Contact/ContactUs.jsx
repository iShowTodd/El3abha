import heroImage from "../../../assets/images/contact.png";
import ContactHero from "./ContactHero.jsx";
import ContactInfo from "./ContactInfo.jsx";
import ContactForm from "./ContactForm.jsx";

export default function ContactUs() {
  return (
    <main className="w-full bg-[#F5F7FB]">
      <ContactHero
        image={heroImage}
        title={
          <>
            Got a question? <br className="sm:hidden" />
            We've got you
          </>
        }
        subtitle="Our team is ready to help you get back on the pitch."
      />

      <section className="px-[16px] sm:px-[24px] lg:px-[48px] py-[40px] sm:py-[56px] lg:py-[72px]">
        <div className="mx-auto max-w-[1240px] grid grid-cols-1 lg:grid-cols-[1fr_minmax(0,640px)] gap-[32px] lg:gap-[48px] items-start">
          <ContactInfo />
          <ContactForm />
        </div>
      </section>
    </main>
  );
}
