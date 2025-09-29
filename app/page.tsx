import AlertButton from "./components/AlertButton";

export default async function HomePage() {
  return (
    <main className="p-8 text-center">
      <h1 className="text-3xl font-bold">Welcome</h1>
      <AlertButton />
    </main>
  );
}
