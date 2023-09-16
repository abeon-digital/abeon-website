export default function checkIsClient(): boolean {
  return typeof window !== "undefined";
}
