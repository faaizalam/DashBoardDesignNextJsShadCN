"use client";
import AppAreaChart from "@/components/AppAreaChart";
import AppBarChart from "@/components/AppBarChart";
import AppPieChart from "@/components/AppPieChart";
import CardList from "@/components/CardList";
import { columns, Payment } from "@/components/table/columns";
import { DataTable } from "@/components/table/data-table";
import Image from "next/image";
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
    {
      id: "728ed5xx2f",
      amount: 1000,
      status: "pending",
      email: "zas@example.com",
    },
    {
      id: "7285xx2f",
      amount: 1000,
      status: "pending",
      email: "junl@example.com",
    },
  ];
}
export default async function page() {
  const data = await getData();
  return (
    <div className="grid grid-cols-1 lg:grid-cols-2 2xl:grid-cols-4 gap-4">
      <div className="bg-primary-foreground p-4  rounded-lg lg:col-span-2">
        <AppBarChart />
      </div>
      <div className="bg-primary-foreground p-4 rounded-lg">
        <CardList title="" />{" "}
      </div>
      <div className="bg-primary-foreground p-4 rounded-lg">
        <AppPieChart />
      </div>
      <div className="bg-primary-foreground p-4 rounded-lg ">
        {" "}
        <DataTable columns={columns} data={data} />
      </div>
      <div className="bg-primary-foreground p-4 rounded-lg lg:col-span-2">
        <AppAreaChart />
      </div>
      <div className="bg-primary-foreground p-4 rounded-lg">
        <CardList title="Popular Content" />{" "}
      </div>
    </div>
  );
}
