import { TableData } from "@/components/common/table/TableData";
import { SearchCustomersQuery } from "@/gql/graphql";
import dayjs from "dayjs";
import { ComponentProps } from "react";
import { CustomersActionMenu } from "./CustomersActionMenu";

type TableRowProps = ComponentProps<"tr"> & {
  customer: SearchCustomersQuery["searchCustomers"]["customers"][0];
  rounded?: boolean;
};

export function CustomersTableRow({
  customer,
  rounded,
  ...props
}: TableRowProps) {
  return (
    <tr {...props}>
      <TableData rounded={rounded}>{customer.name}</TableData>
      <TableData>{customer.email}</TableData>
      <TableData>{customer.cpf}</TableData>
      <TableData>{customer.ticket}</TableData>
      <TableData>
        {dayjs(customer.createdAt).format("DD/MM/YYYY HH:mm")}
      </TableData>
      <TableData>
        {customer.completedAt
          ? dayjs(customer.completedAt).format("DD/MM/YYYY HH:mm")
          : null}
      </TableData>
      <TableData rounded={rounded} className="text-center">
        <CustomersActionMenu customer={customer} />
      </TableData>
    </tr>
  );
}
