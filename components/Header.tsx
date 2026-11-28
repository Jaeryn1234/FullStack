import Button from '@/components/Button';

interface HeaderProps {
    onAddClick: () => void;
}


const Header = ({onAddClick}: HeaderProps) => {
    return (
        <div className="flex flex-col justify-center items-center p-6">
            <div>
                <h1 className="text-4xl font-bold">IMR Movie Database</h1>
            </div>

            <div>
                <p className="text-base font-medium">Add a New Movie</p>
            </div>
        </div>
    );
};
export default Header;
