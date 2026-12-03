import Counter from "./Counter";

export default function CounterPage() {
  return (
    <main style={{ maxWidth: "400px", textAlign: "center" }}>
      <h1>Counter</h1>

      <Counter step={1} color="violet" />
      <Counter step={2} color="skyblue" />
    </main>
  );
}