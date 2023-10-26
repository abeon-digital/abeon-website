export function CoursePrice() {
  return (
    <div className="p-4 bg-white text-lg rounded-lg drop-shadow-md text-zinc-950 max-w-sm">
      <p>
        de{" "}
        <span className="line-through text-zinc-600 font-semibold">R$200</span>{" "}
        por <span className="text-orange-500 font-bold text-2xl">R$89</span> no
        boleto ou PIX ou até{" "}
        <span className="text-orange-500 font-bold text-2xl underline">8x</span>{" "}
        <span className="text-orange-500 font-bold">sem juros</span> no cartão
      </p>
    </div>
  );
}
