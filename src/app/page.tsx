import { CoursePrice } from "@/components/CoursePrice";
import { ValidateIdentificationForm } from "@/components/form/ValidateIdentificationForm";
import Image from "next/image";

export default function Home() {
  return (
    <>
      <main className="flex flex-col items-center font-ududo-mono">
        <section className="bg-[url('/images/man-behind-the-wheel.jpg')] relative bg-cover bg-no-repeat min-h-[135vh] w-full flex items-center justify-center text-sm overflow-hidden">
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
                  <h1 className="font-bold font-odudo-mono text-xl md:text-2xl z-10 drop-shadow-xl">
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
        <section className="text-white relative min-h-screen w-full flex items-center justify-center text-sm bg-[#e9e9e9]">
          <div className="bg-[url('/images/pages/home/man-driving-focused.png')] bg-contain bg-no-repeat z-10 absolute -top-[35vh] left-0 right-0 min-w-screen min-h-[135vh]">
            <h2 className="text-2xl max-w-sm absolute top-1/3 right-[15%]">
              A ABEON está aqui para te ajudar a alcançar o seus objetivos de
              forma{" "}
              <span className="text-5xl text-strong-yellow font-bold">
                eficiente, moderna e acessível.
              </span>
            </h2>
          </div>
        </section>
        <section className="text-[#4A4A4A] relative bg-cover bg-no-repeat min-h-[135vh] w-full flex flex-col items-center text-sm overflow-hidden -mt-[35vh]">
          <div className="flex flex-col items-center gap-3 bg-[#e9e9e9]">
            <small className="text-2xl mt-24">Nem 1... nem 2... nem 3...</small>
            <h2 className="text-3xl text-[#FF7A00] uppercase">
              6 Motivos para escolher a ABEON:
            </h2>
          </div>
          <hr className="mt-6 border-t-2 w-[50%] border-[#FF7A00]" />
          <div className="grid grid-cols-2 w-screen min-h-screen bg-[#e9e9e9]">
            <aside className="flex justify-end items-center">
              <ul>
                <li className="max-w-sm">
                  <div className="flex flex-row">
                    <span className="text-[#FF7A00] text-5xl">01.</span>
                    <h3 className="text-2xl mt-6">
                      Uma metodologia única, exclusiva e inovadora!
                    </h3>
                  </div>
                  <div className="flex justify-end">
                    <p className="max-w-[310px] mt-6 text-lg">
                      A metodologia &quot;Já Entendi&ldquo; é um sucesso com{" "}
                      <b>mais de 1.200.000 alunos</b>, já acumula mais de 40
                      prêmios de inovação, reconhecendo nossa excelência, como:
                      500startups, Japan prize, Unicef, Visão de Sucesso e
                      Prêmio Pão de Açúcar.
                    </p>
                  </div>
                </li>
              </ul>
            </aside>
            <aside>
              <figure className="relative w-[75%] h-full ml-12">
                <Image
                  alt="Companies cases"
                  src="/images/pages/home/companies-case.png"
                  layout="fill"
                  objectFit="contain"
                />
              </figure>
            </aside>
          </div>
        </section>
      </main>
    </>
  );
}
