export default function Posts({ data }) {
  return (
    <div>
      <ul className="posts">
        {data.data.map((post) => (
          <li key={post.id}>
            <h4>{post.title}</h4>
            <p>{post.body}</p>
            <span>Author: {post.author}</span>
          </li>
        ))}
      </ul>
    </div>
  );
}
