import { PiggyBank, ReceiptText, Wallet, Sparkles, CircleDollarSign } from "lucide-react";
import React, { useEffect, useState } from "react";
import formatNumber from "../../../../../utils";

function CardInfo({ budgetList, incomeList }) {
    const [totalBudget, setTotalBudget] = useState(0)
    const [totalSpend, setTotalSpend] = useState(0)
    const [totalIncome, setTotalIncome] = useState(0)

    useEffect(() => {
        if (budgetList.length > 0 || incomeList.length > 0) {
            CalculateCardInfo();
        }
    }, [budgetList, incomeList])


    const CalculateCardInfo = () => {
        let totalBudget_ = 0
        let totalIncome_ = 0
        let totalSpend_ = 0

        budgetList.forEach((element) => {
            totalBudget_ = totalBudget_ + Number(element.amount)
            totalSpend_ = totalSpend_ + element.totalSpend
        });
        incomeList.forEach((element) => {
            totalIncome_ = totalIncome_ + element.totalAmount
        });

        setTotalBudget(totalBudget_)
        setTotalIncome(totalIncome_)
        setTotalSpend(totalSpend_)
    }

    return (
        <div>
            {budgetList.length > 0 ? (
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-5 font-sans">

                    {/* <div className="mt-7 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5"> */}
                    <div className="p-7 mt-7 border rounded-2xl flex items-center justify-between bg-pink-100">
                        <div>
                            <PiggyBank className="rounded-full bg-pink-600 p-3 h-20 w-20 text-white" />
                            <h2 className="text-sm text-pink-800 mt-4">Total Budget</h2>
                        </div>

                        <h2 className="font-bold text-2xl text-pink-800">{formatNumber(totalBudget)}</h2>


                    </div>
                    {/* <PiggyBank className="rounded-full bg-blue-800 p-3 h-12 w-12 text-white" />

                    </div> */}

                    {/* <div className="mt-7 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5"> */}
                    <div className="p-7 mt-7 border rounded-2xl flex items-center justify-between bg-pink-100">
                        <div>
                            <ReceiptText className="rounded-full bg-pink-600 p-3 h-20 w-20 text-white" />
                            <h2 className="text-sm text-pink-800 mt-4">Total Spent</h2>
                        </div>

                        <h2 className="font-bold text-2xl text-pink-800">{formatNumber(totalSpend)}</h2>
                    </div>
                    {/* <ReceiptText className="rounded-full bg-blue-800 p-3 h-12 w-12 text-white" /> */}

                    {/* </div> */}

                    {/* <div className="mt-7 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5"> */}
                    <div className="p-7 mt-7 border rounded-2xl flex items-center justify-between bg-pink-100">
                        <div>
                            <Wallet className="rounded-full bg-pink-600 p-3 h-20 w-20 text-white" />
                            <h2 className="text-sm text-pink-800 mt-4">Number of Budgets</h2>
                        </div>
                        <h2 className="font-bold text-2xl text-pink-800">{budgetList?.length}</h2>
                    </div>
                    {/* <Wallet className="rounded-full bg-blue-800 p-3 h-12 w-12 text-white" /> */}

                    {/* </div> */}

                    {/* <div className="mt-7 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5"> */}
                    <div className="p-7 mt-7 border rounded-2xl flex items-center justify-between bg-pink-100">
                        <div>
                            <CircleDollarSign className="rounded-full bg-pink-600 p-3 h-20 w-20 text-white" />
                            <h2 className="text-sm text-pink-800 mt-4">Sum of Income Streams</h2>
                        </div>
                        <h2 className="font-bold text-2xl text-pink-800">{formatNumber(totalIncome)}</h2>
                    </div>
                    {/* <CircleDollarSign className="rounded-full bg-blue-800 p-3 h-12 w-12 text-white" /> */}

                    {/* </div> */}


                </div>
            ) : (
                <div className="grid mt-7 grid-cols-1 lg:grid-cols-2 gap-5">
                    {[1, 2, 3, 4].map((item, index) => (
                        <div
                            className="h-[110px] w-full bg-pink-100 animate-pulse rounded-lg"
                            key={index}
                        ></div>
                    ))}
                </div>
            )}
        </div>
    )

}
export default CardInfo
