import React, { useEffect } from "react";
import Image from "next/image";
import { LayoutGrid, PiggyBank, ReceiptText, ShieldCheck, CircleDollarSign } from "lucide-react";
import { UserButton } from "@clerk/nextjs";
import { usePathname } from "next/navigation";
import Link from "next/link";

function SideNav() {
    const menuList = [
        {
            id: 1,
            name: "Dashboard",
            icon: LayoutGrid,
            path: "/dashboard"
        },
        {
            id: 2,
            name: "Incomes",
            icon: CircleDollarSign,
            path: "/dashboard/incomes"
        },
        {
            id: 3,
            name: "Budgets",
            icon: PiggyBank,
            path: "/dashboard/budgets"
        },
        {
            id: 4,
            name: "Expenses",
            icon: ReceiptText,
            path: "/dashboard/expenses"
        }
    ]
    const path = usePathname();
    useEffect(() => {
        console.log(path)
    }, [path])

    return (
        <div className="h-screen p-5 border shadow-sm">
            <div className="flex flex-row items-center">
                <Image src={'/logo.png'} alt="logo" width={30} height={30} className="rounded-full" />
                <span className="text-pink-700 font-bold text-lg ml-2 font-light">Smart Money Babes</span>
            </div>
            <div className="mt-5">
                {menuList.map((menu, index) => (
                    <Link
                        href={menu.path} key={index}
                    >
                        <h2 className={`flex gap-2 items-center text-pink-700 font-medium font-serif mb-2 p-4 cursor-pointed rounded-full
                                        hover:text-pink-800 hover:bg-pink-100 ${path == menu.path && "text-pink-800 bg-pink-100"}`}>
                            <menu.icon />
                            {menu.name}

                        </h2>
                    </Link>
                ))}
            </div>

        </div>
    )
}
export default SideNav
