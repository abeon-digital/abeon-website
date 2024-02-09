import { VimeoVideoModal } from "@/components/VideoModal";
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
                <VimeoVideoModal videoId="911552490" />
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
        <section className="pt-6 pb-24 w-full">
          <Carousel
            items={STUDENT_STEPS_CAROUSEL_ITEMS}
            title="Recupere sua CNH"
          />
        </section>
        <footer className="w-full">
          <hr className="h-1 bg-zinc-300 w-full" />
          <div className="w-full flex flex-col items-center justify-center gap-14 py-11">
            <Image
              src="/logo/abeon-black.svg"
              height={53}
              width={119}
              alt="Abeon logo"
            />
            <address className="flex flex-col lg:flex-row items-start lg:items-center gap-4 lg:gap-14 mb-10 lg:mb-0">
              <div className="flex items-center gap-4">
                <div className="min-h-[42px] min-w-[42px] bg-zinc-100 rounded-full flex items-center justify-center">
                  <Image
                    src="/icons/whatsapp.svg"
                    alt="WhatsApp icon"
                    height={24}
                    width={24}
                  />
                </div>
                <small className="font-normal not-italic text-base">
                  41 9 9283-7570
                </small>
              </div>
              <div className="flex items-center gap-4">
                <div className="min-h-[42px] min-w-[42px] bg-zinc-100 rounded-full flex items-center justify-center">
                  <Image
                    src="/icons/verified-black.svg"
                    alt="Verified icon"
                    height={24}
                    width={24}
                  />
                </div>
                <small className="font-normal not-italic text-base">
                  39.292.028/0001-85
                </small>
              </div>
              <div className="flex items-center gap-4">
                <div className="min-h-[42px] min-w-[42px] bg-zinc-100 rounded-full flex items-center justify-center">
                  <Image
                    src="/icons/at-sign.svg"
                    alt="At sign icon"
                    height={24}
                    width={24}
                  />
                </div>
                <a href="mailto:contato@abeon.com.br">
                  <small className="font-normal not-italic text-base">
                    contato@abeon.com.br
                  </small>
                </a>
              </div>
            </address>
          </div>
        </footer>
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

const STUDENT_STEPS_CAROUSEL_ITEMS: CarouselItem[] = [
  {
    icon: "click.svg",
    title: "Consultar",
    content: "Verifique se está apto para fazer o curso",
  },
  {
    icon: "rocket.svg",
    title: "Matricular-se",
    content: "Preencha os dados e matricule-se no curso",
  },
  {
    icon: "play-outlined.svg",
    title: "Estudar",
    content: "Prepare-se para a prova do DETRAN",
  },
  {
    icon: "paper.svg",
    title: "Agendar a prova",
    content: "Agende a sua prova e recupere sua CNH",
  },
];
