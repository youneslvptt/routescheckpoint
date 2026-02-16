import { useState } from "react";

function AddMovie({ addMovie }) {
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [posterURL, setPosterURL] = useState("");
  const [rating, setRating] = useState(0);
  const [trailer, setTrailer] = useState("");

  const handleAdd = () => {
    const newMovie = {
      title,
      description,
      posterURL,
      rating: Number(rating),
      trailer,
    };

    addMovie(newMovie);

    
    setTitle("");
    setDescription("");
    setPosterURL("");
    setRating(0);
    setTrailer("");
  };

  return (
    <div>
      <h2>Add Movie</h2>

      <input
        type="text"
        placeholder="Write a Title"
        value={title}
        onChange={(e) => setTitle(e.target.value)}
      />

      <input
        type="text"
        placeholder="Give a Description"
        value={description}
        onChange={(e) => setDescription(e.target.value)}
      />

      <input
        type="file"
        placeholder="Image URL"
        value={posterURL}
        onChange={(e) => setPosterURL(e.target.value)}
      />

      <input
        type="number"
        placeholder="Rate"
        value={rating}
        onChange={(e) => setRating(e.target.value)}
        max="5"
      />

      <input
        type="text"
        placeholder="Trailer embed link"
        value={trailer}
        onChange={(e) => setTrailer(e.target.value)}
      />

      <button onClick={handleAdd}>Add</button>
    </div>
  );
}

export default AddMovie;
