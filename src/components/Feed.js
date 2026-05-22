import React, { useEffect, useState } from "react";
import axios from "axios";

function Feed() {

  const [posts, setPosts] = useState([]);

  useEffect(() => {

    axios
      .get("http://localhost:5000/api/posts")
      .then((response) => {
        console.log(response.data);
        setPosts(response.data);
      })
      .catch((error) => {
        console.log(error);
      });

  }, []);

  return (

    <div
      style={{
        display: "grid",
        gridTemplateColumns: "repeat(auto-fill, minmax(250px, 1fr))",
        gap: "20px",
        padding: "20px"
      }}
    >

      {posts.map((post) => (

        <div
          key={post._id}
          style={{
            border: "1px solid lightgray",
            borderRadius: "10px",
            overflow: "hidden"
          }}
        >

          <img
            src={post.image}
            alt={post.title}
            style={{
              width: "100%",
              height: "300px",
              objectFit: "cover"
            }}
          />

          <h3>{post.title}</h3>

        </div>

      ))}

    </div>

  );

}

export default Feed;