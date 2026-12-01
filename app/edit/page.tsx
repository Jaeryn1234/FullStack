/*
 * Name: Jaeryn Franco
 * Date: November 28, 2026
 * Program: IMR Movies Edit page
 * Description: This page is dedicated to updating and removing movies that are already in the database.
 * Input: the user clicks Edit on a movie card, changes its details in the form, and presses Save Changes,
 * or clicks Delete to remove a movie.
 * Processing: the Movies component loads all movies from /api/movies, sends a PATCH request with the
 * new details when a movie is edited, and a DELETE request when a movie is removed.
 * Output: the movie grid is shown and updates immediately with the edited details or without the deleted movie.
 */
import Movies from "@/components/Movies";
import Header from "@/components/Header";

const EditPage = () => {
    // ----- Render -----
    return (
        <div className="mx-auto max-w-5xl">
            <Header title="Edit Movies" subtitle="Click Edit on a movie to update its details" />

            {/* Movie list with Edit / Delete buttons (refresh never changes here) */}
            <Movies refresh={false} />
        </div>
    );
};

export default EditPage;
