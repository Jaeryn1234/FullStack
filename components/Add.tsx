import MovieForm from '@/components/MovieForm';
import {Movie} from '@/data/movies';

interface AddProps {
    showForm: boolean;
    setShowForm: (show: boolean) => void;
    onMovieAdded: () => void;
}

const Add = ({showForm, setShowForm, onMovieAdded}: AddProps) => {

    const handleAdd = (movie: Movie) => {
        onMovieAdded(); //onMovieAdded holds !refresh logic. Basically telling handleAdd to refresh when added
        setShowForm(false);
    };

    return (
        <main>
            <section className="mb-2 flex justify-center">
                <button 
                    type="button"
                    onClick={() => setShowForm(true)}
                    className="bg-[#095EEC] text-white p-4 rounded-md hover:bg-[#0245b9]">
                    + Add Movie
                </button>
            </section>

            {showForm && (
                <MovieForm 
                    onSave={handleAdd} 
                    onHide={() => setShowForm(false)}
                />
            )}
        </main>
    );
};
export default Add;