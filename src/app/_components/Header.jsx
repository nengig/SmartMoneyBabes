'use client'
import React from "react"
import Image from "next/image"
import { Button } from "../../components/ui/button"
import { UserButton, useUser } from "@clerk/nextjs"
import Link from "next/link"

function Header() {
    const { user, isSignedIn } = useUser()

    return (
        <div className="p-5 flex justify-between items-center border shadow-sm">
            <div className="flex flex-row items-center">
                <Image src={'/logo.png'} alt="logo" width={40} height={40} className="rounded-full" />
                <span className="text-pink-700 font-bold text-2xl ml-6 font-light">Smart Money Babes</span>
            </div>
            <div className="flex flex-row items-center">
                <Link href="/dashboard">
                    <Button variant="outline" className="rounded-full mr-5 bg-pink-100 text-pink-500">Dashboard</Button>
                </Link>
                {isSignedIn ?
                    (<UserButton />) :
                    (
                        <Link href="/sign-in">
                            <Button className="rounded-full">Get Started</Button>
                        </Link>
                    )}
            </div>

        </div>
    )
}
export default Header