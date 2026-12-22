import { getStoredUser } from "../api";
import Card from "./Card";

const posts = [
  {
    id: 1,
    description: "Hackathon registrations are now open for all branches!",
    likes: 24,
  },
  {
    id: 2,
    description: "New study pods added to the main campus library.",
    likes: 42,
  },
  {
    id: 3,
    description: "Annual cultural fest auditions start this Friday.",
    likes: 18,
  },
  {
    id: 4,
    description: "Guest lecture on AI & Cloud Computing tomorrow at 10 AM.",
    likes: 35,
  },
];

function Dashboard() {
  const user = getStoredUser();

  return (
    <main className="page-container">
      <h2>Campus Connect Feed</h2>
      <p>
        Welcome, <strong>{user?.name}</strong> ({user?.email}) — Role:{" "}
        <strong>{user?.role}</strong>
      </p>

      <div className="cardorder">
        {posts.map((post) => (
          <Card
            key={post.id}
            description={post.description}
            initialLikes={post.likes}
          />
        ))}
      </div>
    </main>
  );
}

export default Dashboard;
