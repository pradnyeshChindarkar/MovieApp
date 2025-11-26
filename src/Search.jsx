const Search = ({ searchTerm, setSearchTerm }) => {
  return (
    <div className="search mt-5">
      <div className="flex gap-1 justify-center">
        <img src="/search.svg" alt="Search" className="w-5 border-red-200" />

        <input
          className="w-96 sm:w-lg md:w-lg p-2 border rounded-full border-gray-400 focus:border-orange-400 focus:outline-none"
          type="text"
          placeholder="Search 1000+ of movies, series, short-films and more..."
          value={searchTerm}
          onChange={(event) => setSearchTerm(event.target.value)}
        />
      </div>
    </div>
  );
};

export default Search;
