import { CoursePrice } from "@/components/CoursePrice";
import { ValidateIdentificationForm } from "@/components/form/ValidateIdentificationForm";
import { FooterCTA } from "@/components/pages/home/FooterCTA";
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
              <div>
                <div className="max-w-sm">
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
                </div>
              </div>
            </aside>
            <aside>
              <figure className="relative w-[75%] h-full ml-12">
                <Image
                  alt="Companies cases"
                  src="/images/pages/home/companies-case.png"
                  layout="fill"
                  objectFit="contain"
                  className="z-20"
                />
              </figure>
            </aside>
          </div>
          <div className="grid grid-cols-2 w-screen min-h-screen bg-white -mt-32">
            <aside>
              <figure className="relative w-[75%] h-full">
                <Image
                  alt="Companies cases"
                  src="/images/pages/home/neural.png"
                  layout="fill"
                  objectFit="contain"
                  className="z-20"
                />
              </figure>
            </aside>
            <aside className="flex justify-start items-center">
              <div>
                <div className="max-w-lg flex flex-col items-end">
                  <div className="flex flex-row">
                    <span className="text-[#FF7A00] text-5xl">02.</span>
                    <h3 className="text-2xl mt-6">
                      Neurociência aplicada ao seu aprendizado!
                    </h3>
                  </div>
                  <div className="flex justify-end w-full">
                    <p className="max-w-[430px] mt-6 text-lg">
                      Oferecemos recursos didáticos exclusivos, como
                      storytelling, neurociência da aprendizagem, heutagogia,
                      mapas mentais, andragogia e design instrucional. Essas
                      ferramentas potencializam seu aprendizado, tornando-o mais
                      envolvente e eficaz.
                    </p>
                  </div>
                </div>
              </div>
            </aside>
          </div>
          <div className="grid grid-cols-2 relative w-screen min-h-screen -mt-48">
            <figure className="absolute w-[90%] h-full top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2">
              <Image
                alt="Companies cases"
                src="/images/pages/home/third-benefit.png"
                layout="fill"
                objectFit="contain"
                className="z-0"
              />
            </figure>
            <aside className="flex justify-end items-center relative mr-16">
              <div className="absolute">
                <div className="max-w-sm text-white">
                  <div className="flex flex-row">
                    <span className="text-5xl">03.</span>
                    <h3 className="text-2xl mt-6">
                      Mais agilidade,menos burocracia!
                    </h3>
                  </div>
                  <div className="flex justify-end">
                    <p className="max-w-[310px] mt-6 text-lg">
                      Nosso sistema e integrado ao DETRAN! Contamos com um time
                      agil para resolver seu problema. garantindo que você ganhe
                      tempo e aprimore a aprendizagem em todas as etapas!
                    </p>
                  </div>
                </div>
              </div>
            </aside>
            <aside></aside>
          </div>
          <div className="grid grid-cols-2 w-screen min-h-screen -mt-36">
            <aside>
              <figure className="relative w-[75%] h-full">
                <Image
                  alt="Companies cases"
                  src="/images/pages/home/people-smiling.png"
                  layout="fill"
                  objectFit="contain"
                  className="z-20"
                />
              </figure>
            </aside>
            <aside className="flex justify-start items-center">
              <div>
                <div className="max-w-md flex flex-col items-end">
                  <div className="flex flex-row">
                    <span className="text-[#FF7A00] text-5xl">04.</span>
                    <h3 className="text-2xl mt-6">Equipe multidisciplinar!</h3>
                  </div>
                  <div className="flex justify-start">
                    <p className="max-w-[310px] mt-6 text-lg">
                      Nossos cursos são cuidadosamente elaborados por uma equipe
                      multidisciplinar de Especialistas, Mestres e Doutores,
                      garantindo uma formação completa e atualizada. Conte com o
                      conhecimentode profissionais altamente qualificados.
                    </p>
                  </div>
                </div>
              </div>
            </aside>
          </div>
          <div className="relative grid grid-cols-2 w-screen min-h-screen bg-[#e9e9e9] -mt-32">
            <div className="absolute z-10 left-[10%] -bottom-14 h-full w-72">
              <figure className="relative w-full h-full">
                <Image
                  alt="Companies cases"
                  src="/images/pages/home/verify.png"
                  layout="fill"
                  objectFit="contain"
                  className="z-20"
                />
              </figure>
            </div>
            <aside className="flex justify-end items-center">
              <div>
                <div className="max-w-sm">
                  <div className="flex flex-row">
                    <span className="text-[#FF7A00] text-5xl">05.</span>
                    <h3 className="text-2xl mt-6">
                      Empresas que assinam embaixo!
                    </h3>
                  </div>
                  <div className="flex justify-end">
                    <p className="max-w-[310px] mt-6 text-lg">
                      Todo esse trabalho traz parcerias com empresas de renome,
                      que assinam embaixoe confirmam nossos resultados, como:
                      Natura, Boticário, Votorantim, Walmart, Pão de Açúcar e
                      Senai.
                    </p>
                  </div>
                </div>
              </div>
            </aside>
            <aside>
              <figure className="relative w-full h-full ml-4">
                <Image
                  alt="Companies cases"
                  src="/images/pages/home/companies.png"
                  layout="fill"
                  objectFit="contain"
                  className="z-20"
                />
              </figure>
            </aside>
          </div>
          <div className="grid grid-cols-2 relative w-screen min-h-screen -mt-7">
            <figure className="absolute w-screen h-full top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2">
              <Image
                alt="Companies cases"
                src="/images/pages/home/people.png"
                layout="fill"
                objectFit="contain"
                className="z-0"
              />
            </figure>
            <aside></aside>
            <aside className="flex justify-start items-center relative ml-24">
              <div className="absolute">
                <div className="max-w-sm">
                  <div className="flex flex-col">
                    <span className="text-5xl text-[#FF7A00]">06.</span>
                    <h3 className="text-2xl mt-6 text-[#4A4A4A]">
                      Ganhe um curso paraseu desenvolvimento à sua escolha!
                    </h3>
                  </div>
                  <div className="flex justify-start text-[#4A4A4A]">
                    <p className="max-w-[310px] mt-6 text-lg">
                      Ao adquirir qualquer curso da ABEON, você garante, sem
                      nenhum custo adicional, um dos diversos cursos disponíveis
                      que ajudarão em seu desenvolvimento profissional! Confira
                      alguns dos cursos disponíveis: Assistente Administrativo
                      financeiro Oratório e apresentações profissionais
                      Recepcionista Treinamento de Vendas Venda Direta
                      Estratégia de Vendas Fundamentos do Teleatendimento
                    </p>
                  </div>
                </div>
              </div>
            </aside>
          </div>
          <div className="grid grid-cols-2 relative w-screen min-h-[139vh] mt-11">
            <figure className="absolute w-full h-full">
              <Image
                alt="Companies cases"
                src="/images/pages/home/footer.png"
                layout="fill"
                objectFit="contain"
                className="z-0"
              />
            </figure>
            <div className="w-screen absolute z-10 flex justify-center">
              <div className="w-full max-w-4xl">
                <p className="text-5xl text-[#FF7A00] mt-24 max-w-md font-semibold">
                  A decisão mais fácil que você fará hoje!
                </p>
                <FooterCTA />
              </div>
            </div>
            <div className="w-full min-h-[150px] absolute bottom-0 grid grid-cols-5">
              <aside className="col-span-2"></aside>
              <aside className="col-span-3 min-h-[50px] flex flex-col text-2xl text-white pl-16">
                <small className="font-bold">@abeondigital</small>
                <small>CNPJ 39.292.028/0001-85</small>
              </aside>
            </div>
          </div>
        </section>
      </main>
    </>
  );
}
