import { useEffect, useState } from "react";
import axios from "axios";
import BlogCard from "../components/BlogCard";
function Home() {
    const [blogs, setBlogs] = useState([]);
    const [title, setTitle] = useState("");
    const [content, setContent] = useState("");
    const [author, setAuthor] = useState("");
    useEffect(() => {
        fetchBlogs();
    }, []);
    const fetchBlogs = async () => {
        try {
            const response = await axios.get(
                "http://localhost:5000/api/blogs"
            );
            setBlogs(response.data);
        } catch (error) {
            console.log(error);
        }
    };
    const createBlog = async () => {
        try {
            await axios.post(
                "http://localhost:5000/api/blogs/add",
                {
                    title,
                    content,
                    author,
                }
            );
            alert("Blog Created Successfully");
            fetchBlogs();
            setTitle("");
            setContent("");
            setAuthor("");
        } catch (error) {
            console.log(error);
        }
    };
    return (
        <div
        style={{
            minHeight: "100vh",
            backgroundColor: "#0f172a",
            padding: "40px",
        }}
        >
        <h1
        style={{
            textAlign: "center",
            fontSize: "60px",
            color: "white",
            marginBottom: "40px",
        }}
        >
        Blog Platform
        </h1>
        <div
        style={{
            marginBottom: "40px",
        }}
        >
        <input
        type="text"
        placeholder="Enter Blog Title"
        value={title}
        onChange={(e) => setTitle(e.target.value)}
        style={{
            display: "block",
            marginBottom: "15px",
            padding: "15px",
            width: "350px",
            borderRadius: "10px",
            border: "none",
            fontSize: "16px",
        }}
        />
        <input
        type="text"
        placeholder="Enter Author Name"
        value={author}
        onChange={(e) => setAuthor(e.target.value)}
        style={{
            display: "block",
            marginBottom: "15px",
            padding: "15px",
            width: "350px",
            borderRadius: "10px",
            border: "none",
            fontSize: "16px",
        }}
        />
        <textarea
        placeholder="Write Blog Content"
        value={content}
        onChange={(e) => setContent(e.target.value)}
        style={{
            display: "block",
            marginBottom: "15px",
            padding: "15px",
            width: "350px",
            height: "140px",
            borderRadius: "10px",
            border: "none",
            fontSize: "16px",
        }}
        />
        <button
        onClick={createBlog}
        style={{
            padding: "12px 25px",
            backgroundColor: "#38bdf8",
            color: "white",
            border: "none",
            borderRadius: "10px",
            cursor: "pointer",
            fontSize: "16px",
            fontWeight: "bold",
        }}
        >
        Create Blog
        </button>
        </div>
        <div>
        {blogs.map((blog) => (
        <BlogCard
        key={blog._id}
        blog={blog}
        />
        ))}
        </div>
        </div>
    );
}
export default Home;