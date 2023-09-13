import { TableData } from "@/components/common/table/TableData";
import { SearchCustomersQuery } from "@/gql/graphql";
import dayjs from "dayjs";
import { ComponentProps } from "react";
import { StudentsActionMenu } from "./StudentsActionMenu";

type TableRowProps = ComponentProps<"tr"> & {
  customer: SearchCustomersQuery["searchCustomers"]["customers"][0];
  rounded?: boolean;
  onCertificateSuccess?: VoidFunction;
};

export function StudentsTableRow({
  customer,
  rounded,
  onCertificateSuccess,
  ...props
}: TableRowProps) {
  return (
    <tr {...props}>
      <TableData rounded={rounded}>{customer.name}</TableData>
      <TableData>{customer.email}</TableData>
      <TableData>{customer.cpf}</TableData>
      <TableData>{customer.ticket}</TableData>
      <TableData>{customer.certificationId}</TableData>
      <TableData>
        {dayjs(customer.createdAt).format("DD/MM/YYYY HH:mm")}
      </TableData>
      <TableData>
        {customer.completedAt
          ? dayjs(customer.completedAt).format("DD/MM/YYYY HH:mm")
          : null}
      </TableData>
      <TableData rounded={rounded} className="text-center">
        <StudentsActionMenu
          onCertificateSuccess={onCertificateSuccess}
          customer={customer}
        />
      </TableData>
    </tr>
  );
}
