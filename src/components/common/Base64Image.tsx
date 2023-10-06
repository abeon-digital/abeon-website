import Image, { ImageProps } from "next/image";

type Base64ImageProps = Omit<ImageProps, "src"> & {
  base64: string;
};

export function Base64Image({ base64, alt, ...props }: Base64ImageProps) {
  const image = `data:image/png;base64,${base64}`;

  return <Image {...props} src={image} alt={alt} />;
}
