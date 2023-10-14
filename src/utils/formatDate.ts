import dayjs from "dayjs";
import "dayjs/locale/pt-br";

export function formatDate(date: Date) {
  const year = date.getFullYear();
  const month = String(date.getMonth() + 1).padStart(2, "0");
  const day = String(date.getDate()).padStart(2, "0");
  const hour = String(date.getHours()).padStart(2, "0");
  const minute = String(date.getMinutes()).padStart(2, "0");

  const formattedDate = `${year}-${month}-${day}T${hour}:${minute}`;

  return formattedDate;
}

export function formateBoletoExpirationDate(dateString: string) {
  dayjs.locale("pt-br");
  const parsedDate = dayjs(dateString);
  const formattedDate = parsedDate.format("DD [de] MMMM");
  return formattedDate;
}
