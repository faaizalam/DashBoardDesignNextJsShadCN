"use client";
import { columns, Payment } from "@/components/table/columns";
import { DataTable } from "@/components/table/data-table";

async function getData(): Promise<Payment[]> {
  // Fetch data from your API here.
  return [
    {
      id: "728ed52f",
      amount: 100,
      status: "pending",
      email: "faaiz@example.com",
    },
    {
      id: "728ed5x2f",
      amount: 1010,
      status: "pending",
      email: "m@example.com",
    },
    {
      id: "728ed5xx2f",
      amount: 1000,
      status: "pending",
      email: "adeel@example.com",
    },
  ];
}
export default async function page() {
  const data = await getData();
  return (
    <div className="container mx-auto py-10">
      <DataTable columns={columns} data={data} />
    </div>
  );
}
