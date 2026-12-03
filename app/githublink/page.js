export default function GitHubPage() {
    return (
      <main style={{ maxWidth: "800px", margin: "150px auto", padding: "20px" }}>
        <h1>Final Project Idea</h1>
  
        <p>
          For our final project, we want to explore how a website can help people
          find bike parts that fit together. When a user picks a bike frame,
          our site will show which parts fit that frame. You can also view the
          code for this homework on {" "}
        <a
          href="https://github.com/ljb52/nextJS"
          style={{ color: "#2563eb", textDecoration: "underline" }}
        >
        GitHub
        </a>.
        </p>
      </main>
    );
  }