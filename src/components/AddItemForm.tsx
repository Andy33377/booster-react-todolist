import { Button } from "@mui/material";
import { useState, type ChangeEvent } from "react";

type AddItemFormPropsType = {
  onAddItem: (title: string) => void;
};

export default function AddItemForm({ onAddItem }: AddItemFormPropsType) {
  const [title, setTitle] = useState("");
  const [error, setError] = useState<string | null>(null);

  const handleInput = (e: ChangeEvent<HTMLInputElement>) => {
    setTitle(e.target.value);

    if (error) {
      setError(null);
    }
  };

  const addTask = () => {
    if (!title.trim()) {
      setError("Title is required");
      return;
    }

    onAddItem(title);

    setTitle("");
    setError(null);
  };

  return (
    <div>
      <input
        value={title}
        onChange={handleInput}
        className={error ? "error" : ""}
      />

      <Button variant="outlined" onClick={addTask}>
        +
      </Button>

      {error && <div className="error-message">{error}</div>}
    </div>
  );
}
