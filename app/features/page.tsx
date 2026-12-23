const features = [
  { title: "One click", text: "Sign in without filling out any forms." },
  { title: "Safe", text: "Your Google password is never shared with this app." },
  { title: "Simple", text: "One less password to remember." },
];

export default function Features() {
  return (
    <main className="mx-auto w-full max-w-5xl flex-1 px-6 py-16">
      <h1 className="text-4xl font-bold">Features</h1>
      <ul className="mt-8 grid gap-6 md:grid-cols-3">
        {features.map((feature) => (
          <li key={feature.title} className="border-l-4 border-[#3157e0] pl-4">
            <h2 className="text-lg font-semibold">{feature.title}</h2>
            <p className="opacity-75">{feature.text}</p>
          </li>
        ))}
      </ul>
    </main>
  );
}