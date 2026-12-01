/*
 * Name: Jaeryn Franco
 * Date: November 28, 2026
 * Program: IMR Movies Navbar component
 * Description: This component is the navigation bar shown at the top of every page.
 * Input: it reads the list of pages from the navData array (Home, Add Movies, Edit Movies).
 * Processing: it loops over navData and creates a Next.js Link for each page so navigation happens
 * without a full page reload.
 * Output: it renders the IMR logo link and a row of navigation links that stacks on small screens.
 */
import Link from "next/link";


const navData = [
    {url: "/", text: "Home"},
    {url: "/add", text: "Add Movies"},
    {url: "/edit", text: "Edit Movies"},
];

const Navbar = () => {
    return (
        <header className="bg-[#12294F] border-b border-slate-200">
            <div className="max-w-5xl mx-auto px-4 py-3 sm:px-6 sm:py-4 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
                <div className="flex justify-center sm:justify-start">
                    <Link className="text-center text-base font-bold text-white sm:text-lg" href="/">
                        IMR
                    </Link>
                </div>
                {/* Navigation links */}
                <nav className="grid w-full grid-cols-3 gap-1 sm:flex sm:w-auto sm:gap-2">
                    {
                        navData.map((nav) => (
                        <div
                            key={nav.url}
                            className="flex min-w-0 items-center justify-center rounded px-1 py-3 text-center text-xs text-white transition hover:bg-[#10233D] sm:h-18 sm:w-30 sm:p-3 sm:text-sm"
                        >
                            <Link className="whitespace-nowrap" href={nav.url}>{nav.text}</Link>
                        </div>
                        ))
                    }
                </nav>
            </div>
        </header>
    );
};
export default Navbar;