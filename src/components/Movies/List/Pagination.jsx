import { Pagination } from "neetoui";

const MoviesPagination = ({ totalMovies, page, onPageChange }) => (
  <div className="fixed bottom-0 left-0 right-0 flex justify-start bg-white p-4 shadow-md">
    <Pagination
      count={totalMovies}
      navigate={onPageChange}
      pageNo={page}
      pageSize={10}
    />
  </div>
);

export default MoviesPagination;
