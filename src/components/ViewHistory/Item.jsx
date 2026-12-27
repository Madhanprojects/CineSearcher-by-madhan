import { Delete } from "neetoicons";
import { Button } from "neetoui";

const Item = ({ movie, isSelected, onDelete }) => (
  <div
    className="min-h-10 my-1 flex w-full items-center justify-between rounded-lg bg-gray-100 px-3 py-2 text-left font-semibold"
    id={movie.imdbID}
    style={{
      backgroundColor: isSelected ? "#2f62ff" : "#E4E4F8",
      color: isSelected ? "white" : "black",
    }}
  >
    <div className="truncate">{movie.Title}</div>
    <div>
      <Button style="text" onClick={() => onDelete(movie)}>
        <Delete />
      </Button>
    </div>
  </div>
);

export default Item;
