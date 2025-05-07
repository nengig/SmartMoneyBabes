'use client'
import { React, useState, useEffect } from "react"
import { UserButton, useUser } from "@clerk/nextjs"
import CardInfo from "./_components/CardInfo"
import { db } from "../../../../utils/dbConfig"
import { desc, eq, getTableColumns, sql } from "drizzle-orm";
import { Budgets, Expenses, Incomes } from "../../../../utils/schema";
import BarChartDashboard from "./_components/BarChartDashboard"
import ExpenseListTable from "./expenses/_components/ExpenseListTable"
import BudgetItem from "./budgets/_components/BudgetItem"
function Dashboard() {
    const { user } = useUser()
    const [budgetList, setBudgetList] = useState([])
    const [incomeList, setIncomeList] = useState([])
    const [expenseList, setExpenseList] = useState([])
    const userTerms = ["Hello, Gorgeous", "Hello, Beautiful", "Hey, Babes", "Hello, Sweetie", "Hi, Darling", "Hello, Love"]
    const [userTerm, setUserTerm] = useState(" ")
    const getUserTerm = () => {
        const randomIndex = Math.floor(Math.random() * userTerms.length);
        setUserTerm(userTerms[randomIndex])
    }
    useEffect(() => {
        if (user) {
            getBudgetList();
            getUserTerm();
        }
    }, [user])

    const getBudgetList = async () => {
        const result = await db
            .select({
                ...getTableColumns(Budgets),

                totalSpend: sql`sum(${Expenses.amount})`.mapWith(Number),
                totalItem: sql`count(${Expenses.id})`.mapWith(Number),
            })
            .from(Budgets)
            .leftJoin(Expenses, eq(Budgets.id, Expenses.budgetId))
            .where(eq(Budgets.createdBy, user?.primaryEmailAddress?.emailAddress))
            .groupBy(Budgets.id)
            .orderBy(desc(Budgets.id));
        setBudgetList(result);
        getAllExpenses();
        getIncomeList();
    }
    const getAllExpenses = async () => {
        const result = await db
            .select({
                id: Expenses.id,
                name: Expenses.name,
                amount: Expenses.amount,
                createdAt: Expenses.createdAt,
            })
            .from(Budgets)
            .rightJoin(Expenses, eq(Budgets.id, Expenses.budgetId))
            .where(eq(Budgets.createdBy, user?.primaryEmailAddress.emailAddress))
            .orderBy(desc(Expenses.id));
        setExpenseList(result);
    };
    const getIncomeList = async () => {
        try {
            const result = await db
                .select({
                    ...getTableColumns(Incomes),
                    totalAmount: sql`SUM(CAST(${Incomes.amount} AS NUMERIC))`.mapWith(
                        Number
                    ),
                })
                .from(Incomes)
                .groupBy(Incomes.id); // Assuming you want to group by ID or any other relevant column

            setIncomeList(result);
        } catch (error) {
            console.error("Error fetching income list:", error);
        }
    };
    return (
        <div className='p-8'>
            <h2 className="font-bold text-4xl text-pink-800 font-serif">{userTerm} </h2>
            {budgetList.length > 0 ? 
            (<p className="text-pink-300 font-mono">Here is what is happening with your money. Lets manage your expense.</p>):
            (<p className="text-pink-300 font-mono">Create budgets and expenses to start manging your money.</p>)
            }
            
            <CardInfo budgetList={budgetList} incomeList={incomeList} />
            <div className="grid grid-cols-1 lg:grid-cols-3 mt-6 gap-5">
                <div className="lg:col-span-2">
                    <BarChartDashboard budgetList={budgetList} />

                    <ExpenseListTable
                        expensesList={expenseList}
                        refreshData={() => getBudgetList()}
                    />
                </div>
                <div className="grid gap-5">
                    <h2 className="font-light text-xl text-pink-700 font-sans">Latest Budgets</h2>
                    {budgetList?.length > 0 ?
                        (
                            <>
                            {budgetList.map((budget, index) => (
                                <BudgetItem budget={budget} key={index} />
                            ))}
                    
                            {budgetList.length < 3 && [1, 2].map((item, index) => (
                                <div key={index} className="p-5 border rounded-2xl  h-[150px] bg-pink-100"></div>
                            ))}
                        </>
                        ) : (
                            [1, 2].map((items, index) => (
                                <div key={index} className="p-5 border rounded-2xl  h-[150px] bg-pink-100"></div>
                            ))
                        )}
                </div>
            </div>
        </div>
    )
}
export default Dashboard