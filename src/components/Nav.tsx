import Image from "next/image";
import Link from "next/link";

export function Header() {
  return (
    <header className="w-full bg-white flex items-center justify-center px-4">
      <nav className="py-5 max-w-5xl flex flex-1 items-center justify-between">
        <Link href="/">
          <Image
            height={40}
            width={90}
            quality={100}
            alt="Logo ABEON"
            src="/logo/abeon.svg"
          />
        </Link>
        <Image
          height={40}
          width={169}
          quality={100}
          alt="Logo SENATRAN"
          src="/logo/senatran.svg"
        />
      </nav>
    </header>
  );
}
