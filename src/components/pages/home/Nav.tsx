import Image from "next/image";
import Link from "next/link";

export function Header() {
  return (
    <header className="h-24 w-full bg-white flex items-center justify-center">
      <nav className="w-full max-w-[92%] 3xl:max-w-[1880px] flex flex-1 items-center justify-between">
        <Link href="/">
          <Image
            height={52}
            width={118}
            quality={100}
            alt="Logo ABEON"
            src="/logo/abeon-colorful.svg"
          />
        </Link>
        <Image
          height={40}
          width={169}
          quality={100}
          alt="Homologado pela SENATRAN"
          src="/logo/homologado-senatran.svg"
        />
      </nav>
    </header>
  );
}
