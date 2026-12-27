import defaultImage from "../../../../assets/image-not-found.avif";

const Image = ({ movie }) => (
  <div className="flex flex-col items-center">
    <img
      alt={movie.Title}
      className="h-72 w-full rounded object-cover"
      src={movie.Poster}
      onError={event => {
        event.target.onerror = null;
        event.target.src = defaultImage;
      }}
    />
  </div>
);

export default Image;
