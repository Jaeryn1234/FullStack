/*
 * Name: Jaeryn Franco
 * Date: November 28, 2026
 * Program: IMR Movies Add component
 * Description: This component shows the "+ Add Movie" button and the form used to create a new movie.
 * Input: it receives showForm / setShowForm from the parent page to control whether the form is visible,
 * and an onMovieAdded callback to run after a movie is saved.
 * Processing: clicking the button opens a blank MovieForm; once MovieForm successfully POSTs the movie,
 * handleAdd passes the new movie to the parent and closes the form.
 * Output: it renders the Add Movie button and, when open, the movie form.
 */
import MovieForm from "@/components/MovieForm";
import { Movie } from "@/data/movies";

interface AddProps {
    showForm: boolean;
    setShowForm: (show: boolean) => void;
    onMovieAdded: (movie: Movie) => void;
}

const Add = ({ showForm, setShowForm, onMovieAdded }: AddProps) => {
    // ----- Called by MovieForm after the movie is saved -----
    const handleAdd = (movie: Movie) => {
        onMovieAdded(movie); //onMovieAdded holds the parent's logic (e.g. !refresh on the home page)
        setShowForm(false);
    };

  
    return (
        <div className="px-6 mb-8">
            {/* Add button (hidden while the form is open) */}
            {!showForm && (
                <div className="flex justify-center">
                    <button
                        type="button"
                        onClick={() => setShowForm(true)}
                        className="bg-[#095EEC] text-white font-semibold px-6 py-3 rounded-lg hover:bg-[#0245b9] transition cursor-pointer"
                    >
                        + Add Movie
                    </button>
                </div>
            )}

            {/* Blank form for a new movie */}
            {showForm && (
                <MovieForm
                    onSave={handleAdd}
                    onHide={() => setShowForm(false)}
                />
            )}
        </div>
    );
};
export default Add;
