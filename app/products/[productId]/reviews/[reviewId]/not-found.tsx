"use client"
//all react components in next are server components unless you declare "use client"
import {usePathname} from "next/dist/client/components/navigation";

export default function NotFound(){
    const pathname = usePathname();
    return (
        <div>
            <h2>review not found</h2>
        </div>
    )
}