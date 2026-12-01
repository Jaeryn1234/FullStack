/*
 * Name: Jaeryn Franco
 * Date: November 28, 2026
 * Program: IMR Movies Footer component
 * Description: This component is the footer shown at the bottom of every page.
 * Input: it takes no props; the company and contact details are written directly in the component.
 * Processing: it reuses two shared Tailwind class strings so all footer text is styled consistently.
 * Output: it renders the IMR company info, contact details, and a copyright line.
 */
const medText = "text-md text-slate-300 mb-2 font-semibold";
const smallText = "text-sm text-slate-400";

// dummy data from ai
const Footer = () => {
    return (
        <footer className="shrink-0 bg-[#12294F]">
            <div className="flex flex-row justify-around max-w-5xl mx-auto px-6 py-8">
                <div>
                    <p className={medText}>IMR Movies</p>
                    <p className={smallText}>Internet Movies Rental Company</p>
                    <p className={smallText}>Your destination for discovering and managing movies.</p>
                </div>
                <div>
                    <p className={medText}>Contact Us</p>
                    <p className={smallText}>Email: imr@gmail.com</p>
                    <p className={smallText}>Phone: (403) 000-0000</p>
                    <p className={smallText}>Calgary, Alberta, Canada</p>
                </div>
            </div>

            <div className="flex justify-center border-t border-white p-4">
                <p className={smallText}>© 2026 IMR Movies. All rights reserved.</p>
            </div>
        </footer>
    );
};
export default Footer;
