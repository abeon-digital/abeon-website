import { PlayButton } from "@/components/PlayButton";
import { Carousel, CarouselItem } from "@/components/common/Carousel";
import { ValidateIdentificationForm } from "@/components/form/ValidateIdentificationForm";
import { Header } from "@/components/pages/home/Nav";
import Image from "next/image";

export default function Home() {
  return (
    <>
      <main className="flex flex-col items-center">
        <Header />
        <section className="px-2 lg:px-7 w-full flex items-center justify-center">
          <div className="lg:min-h-screen grid grid-cols-1 lg:grid-cols-5 lg:grid-rows-none rounded-[2rem] bg-gradient-to-tr from-abeon-yellow to-abeon-orange w-full p-4 lg:p-16">
            <aside className="h-full w-full col-span-1 py-8 lg:py-0 row-span-1 lg:col-span-3 flex flex-col items-center lg:items-start justify-start lg:justify-center gap-10 lg:max-w-xl">
              <div className="flex flex-col gap-4 items-center lg:items-start">
                <h1 className="uppercase font-medium text-xs lg:text-sm h-12 rounded-full bg-black/10 flex items-center justify-between pr-3">
                  <Image
                    src="/icons/laptop.svg"
                    alt="Laptop icon"
                    height={48}
                    width={48}
                  />
                  Curso on-line de reciclagem de CNH — EAD
                </h1>
                <h2 className="font-semibold text-center lg:text-left text-4xl lg:text-5xl">
                  Recupere sua CNH dirija com tranquilidade
                </h2>
              </div>
              <div className="flex flex-col lg:flex-row gap-8 items-center">
                <PlayButton label="Conheça a Abeon" content="Aperte o Play!" />
                <div className="flex flex-col items-center lg:items-start gap-2">
                  <figure className="relative h-5 w-[130px]">
                    <Image
                      src="/icons/5-stars.svg"
                      alt="stars"
                      className="h-full w-full"
                      layout="fill"
                    />
                  </figure>
                  <small className="font-medium text-sm">
                    moderno, eficiente e acessível
                  </small>
                </div>
              </div>
              <small className="font-medium text-sm">
                <i>no trânsito, escolha a vida</i>
              </small>
            </aside>
            <aside className="h-full w-full py-8 lg:py-0 col-span-1 row-span-1 lg:col-span-2 flex items-center justify-center lg:justify-end">
              <ValidateIdentificationForm />
            </aside>
          </div>
        </section>
        <section className="py-24 w-full">
          <Carousel
            items={CHOOSE_ABEON_CAROUSEL_ITEMS}
            title="Escolha a Abeon"
          />
        </section>
      </main>
    </>
  );
}

const CHOOSE_ABEON_CAROUSEL_ITEMS: CarouselItem[] = [
  {
    icon: "laptop-white.svg",
    title: "EAD",
    content: "Estude pelo computador, tablet ou celular",
  },
  {
    icon: "bolt.svg",
    title: "Agilidade",
    content: "Finalize o curso em 4 dias",
  },
  {
    icon: "verified.svg",
    title: "Disponibilidade",
    content: "Plataforma disponível 24 horas por dia e 7 dias por semana",
  },
  {
    icon: "chat.svg",
    title: "Atendimento personalizado",
    content: "Tutores especializados para esclarecer suas dúvidas",
  },
];
