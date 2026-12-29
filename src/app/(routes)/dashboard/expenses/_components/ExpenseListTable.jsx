import { db } from "../../../../../../utils/dbConfig";
import { Expenses } from "../../../../../../utils/schema";
import { eq } from "drizzle-orm";
import { Trash } from "lucide-react";
import React from "react";
import { toast } from "sonner";

function ExpenseListTable({ expensesList, refreshData }) {
    const deleteExpense = async (expense) => {
        const result = await db
            .delete(Expenses)
            .where(eq(Expenses.id, expense.id))
            .returning();

        if (result) {
            toast("Expense Deleted!");
            refreshData();
        }
    };
    return (
        <div className="mt-3">
            <h2 className="font-light text-xl text-pink-700 font-sans">Latest Expenses</h2>
            <div className="grid grid-cols-4 rounded-tl-xl rounded-tr-xl bg-pink-100 p-2 mt-3 
            font-bold text-pink-600 font-sans text-xl">
                <h2>Date</h2>
                <h2>Name</h2>
                <h2>Action</h2>
                <h2>Amount</h2>
            </div>
            {expensesList.map((expenses, index) => (
                <div key={index} className="grid grid-cols-4 bg-pink-50 rounded-bl-xl rounded-br-xl p-2 
                text-pink-400 font-light font-mono">
                    <p className="min-w-0 break-words text-xs md:text-lg">{expenses.name}</p>
                    <p className="min-w-0 break-words text-xs md:text-lg">{expenses.amount}</p>
                    <p className="min-w-0 break-words text-xs md:text-lg">{expenses.createdAt}</p>
                    <p  
                        onClick={() => deleteExpense(expenses)}
                        className="text-red-500 cursor-pointer min-w-0 break-words text-xs md:text-lg"
                    >
                        Delete
                    </p>
                    {/* <h2>
            <Trash
              className="text-red-500 cursor-pointer"
              onClick={() => deleteExpense(expenses)}
            />
          </h2> */}
                </div>
            ))}
        </div>
    );
}

export default ExpenseListTable;