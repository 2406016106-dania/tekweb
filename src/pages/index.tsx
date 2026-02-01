import { BASE_API_URL } from '../lib/api';

type Post = {
  id: number;
  title: string;
  body: string;
};

type HomeProps = {
  posts: Post[];
};

export async function getServerSideProps() {
  const res = await fetch(`${BASE_API_URL}/posts?_limit=5`);
  const posts: Post[] = await res.json();

  return {
    props: {
      posts: posts || [],
    },
  };
}

export default function Home({ posts }: HomeProps) {
  return (
    <div style={{ padding: 20 }}>
      <h1>Posts</h1>

      {posts.map((post) => (
        <div key={post.id} style={{ marginBottom: 15 }}>
          <h3>{post.title}</h3>
          <p>{post.body}</p>
        </div>
      ))}
    </div>
  );
}
