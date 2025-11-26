import { getDatabase, ref, get, set, update, query, orderByChild, limitToLast } from "firebase/database";
import { app } from "./firebase.js";

const db = getDatabase(app);

export async function updateWordRank(searchWordTerm, movie) {
    try {
        const movieCountRef = ref(db, `movies/metrics/movie${movie.id}`);
        const snapshot = await get(movieCountRef);


        if (!snapshot.exists()) {
            await set(movieCountRef, {
                searchTerm: searchWordTerm,
                movieId: movie.id,
                count: 1,
                profile_picture: `https://image.tmdb.org/t/p/w500/${movie.poster_path}`
            });
            console.log("Record created");
        } else {
            const dataValue = snapshot.val();
            await update(movieCountRef, {
                count: dataValue.count + 1,
                // only update searchTerm
            });
        }

    } catch (error) {
        console.error("Error creating a record: ", error)
    }
}


export const fetchTrendingMovies = async () => {
    const movieCountRef = ref(db, `movies/metrics`);
    const q = query(movieCountRef, orderByChild("count"), limitToLast(6))

    const snapshot = await get(q);

    const result = [];
    snapshot.forEach(child => {
        result.push({
            id: child.key,
            ...child.val()
        });
    });
    return result.reverse();
}