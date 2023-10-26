import { CoursePrice } from "@/components/CoursePrice";
import { ValidateIdentificationForm } from "@/components/form/ValidateIdentificationForm";
import Image from "next/image";

export default function Home() {
  return (
    <>
      <main className="flex flex-col items-center ">
        <section className="bg-[url('/images/man-behind-the-wheel.jpg')] relative bg-cover bg-no-repeat min-h-screen w-full flex items-center justify-center text-sm overflow-hidden">
          <Image
            src="/images/pages/home/hero-top-shape.svg"
            width={1055}
            height={244}
            alt="Logo"
            quality={100}
            className="absolute -top-4 right-0 object-contain"
          />
          <div className="max-w-5xl text-center flex flex-col gap-2">
            <Image
              src="/logo/abeon-educacao-digital.png"
              height={52}
              width={162}
              alt="Logo"
              className="absolute top-6 left-[8%]"
            />
            <div className="flex items-center justify-center absolute inset-0 z-10 h-screen w-screen">
              <div className="flex flex-row h-full w-full">
                <aside className="h-screen w-full flex flex-col gap-4 items-center justify-center text-white">
                  <h1 className="font-bold font-ibm-plex-sans text-xl md:text-2xl z-10 drop-shadow-xl">
                    Curso de reciclagem de CNH online ( EAD )
                  </h1>
                  <iframe
                    width="560"
                    height="315"
                    src="https://www.youtube.com/embed/HbwtCWdBGZk?si=v-SRjSZ8I_8DiAt8"
                    title="YouTube video player"
                    frameBorder="0"
                    allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                    allowFullScreen
                    style={{
                      borderRadius: 8,
                    }}
                  ></iframe>
                  <CoursePrice />
                </aside>
                <aside className="h-screen w-full flex flex-col items-center justify-center">
                  <ValidateIdentificationForm />
                </aside>
              </div>
            </div>
          </div>
        </section>
      </main>
    </>
  );
}
