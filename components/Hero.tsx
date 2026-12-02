/*
 * Name: Jaeryn Franco
 * Date: November 28, 2026
 * Program: IMR Movies Hero component
 * Description: This component shows the heading at the top of each page.
 * Input: it receives an optional title and subtitle from the page that uses it.
 * Processing: if no title or subtitle is given, it falls back to the default IMR Movie Database text.
 * Output: it renders a centered page title and a smaller subtitle underneath it.
 * It is reused on the Home, Add and Edit pages so every page has a consistent heading.
 */
interface HeroProps {
    title?: string;
    subtitle?: string;
}

const Hero = ({ title, subtitle }: HeroProps) => {
    return (
        <div className="flex flex-col justify-center items-center px-6 pt-10 pb-6 text-center">
            <h1 className="text-4xl font-bold text-slate-900">{title}</h1>
            <p className="mt-2 text-base font-medium text-slate-600">{subtitle}</p>
        </div>
    );
};
export default Hero;
