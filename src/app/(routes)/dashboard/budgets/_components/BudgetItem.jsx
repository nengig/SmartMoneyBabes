import Link from "next/link";
import React from "react";

function BudgetItem({ budget }) {
    const calculateProgressPerc = () => {
        const perc = (budget.totalSpend / budget.amount) * 100;
        return perc > 100 ? 100 : perc.toFixed(2);
    };
    return (
        <Link href={"/dashboard/expenses/" + budget?.id}>
            <div
                className="p-5 border rounded-2xl
    hover:shadow-md cursor-pointer h-[150px] bg-pink-100"
            >
                <div className="flex gap-2 items-center justify-between">
                    <div className="flex gap-2 items-center">
                        <h2 className="text-2xl p-3 rounded-full bg-pink-600">
                            {budget?.icon}
                        </h2>
                        <div>
                            <h2 className="font-bold text-pink-600 font-sans">{budget.name}</h2>
                            <h2 className="text-sm text-pink-300 font-sans">{budget.totalItem} Item</h2>
                        </div>
                    </div>
                    <h2 className="font-bold text-primary text-lg text-pink-300 font-sans"> ${budget.amount}</h2>
                </div>

                <div className="mt-5 font-sans">
                    <div className="flex items-center justify-between mb-3">
                        <h2 className="text-xs text-pink-300 ">
                            ${budget.totalSpend ? budget.totalSpend : 0} Spend
                        </h2>
                        <h2 className="text-xs text-pink-300">
                            ${ (budget.amount - budget.totalSpend).toFixed(2) } Remaining
                        </h2>
                    </div>
                    <div
                        className="w-full
              bg-pink-300 h-2 rounded-full"
                    >
                        <div
                            className="
              bg-primary h-2 rounded-full"
                            style={{
                                width: `${calculateProgressPerc()}%`,
                            }}
                        ></div>
                    </div>
                </div>
            </div>
        </Link>
    );
}

export default BudgetItem;