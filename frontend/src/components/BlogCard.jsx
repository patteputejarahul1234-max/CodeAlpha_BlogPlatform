function BlogCard({ blog }) {
return (
<div
style={{
    backgroundColor: "#334155",
    padding: "25px",
    borderRadius: "15px",
    marginBottom: "25px",
    color: "white",
    boxShadow: "0px 4px 10px rgba(0,0,0,0.3)",
}}
>
<h2
style={{
    marginBottom: "10px",
}}
>
{blog.title}
</h2>
<h4
style={{
    marginBottom: "15px",
}}
>
By {blog.author}
</h4>
<p
style={{
    fontSize: "18px",
    lineHeight: "30px",
}}
>
{blog.content}
</p>
</div>
);
}
export default BlogCard;