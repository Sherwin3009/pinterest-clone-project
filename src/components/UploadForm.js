import { useState } from "react";
import axios from "axios";

function UploadForm() {

    const [title, setTitle] = useState("");
    const [image, setImage] = useState("");
    const [description, setDescription] = useState("");

    const handleSubmit = async (e) => {

        e.preventDefault();

        await axios.post("http://localhost:5000/api/posts", {
            title,
            image,
            description
        });

        alert("Post Added Successfully");

        window.location.reload();

    };

    return (

        <form onSubmit={handleSubmit}>

            <input
                type="text"
                placeholder="Title"
                onChange={(e) => setTitle(e.target.value)}
            />

            <input
                type="text"
                placeholder="Image URL"
                onChange={(e) => setImage(e.target.value)}
            />

            <textarea
                placeholder="Description"
                onChange={(e) => setDescription(e.target.value)}
            />

            <button type="submit">
                Upload
            </button>

        </form>

    );

}

export default UploadForm;