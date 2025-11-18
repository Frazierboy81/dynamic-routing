import { Link, useParams } from "react-router-dom";


interface BlogPageProps {
    blogs: []
}

function BlogDetailsPage({blogs}: BlogPageProps) {
    const {slug} = useParams()

    // Find the matching blog using the slug
    const blog = blogs.find((blog) => blog.slug === slug);

    console.log(blog);
    
    if (!blog) return <h1>Blog not Found: {slug}</h1>

    return (

        <main>
            <Link to='/blog'>Back</Link>
            <h2>{blog.title}</h2>
            <p>{blog.content}</p>
        </main>
    )
}

export default BlogDetailsPage;