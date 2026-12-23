import GoogleLogin from "@/components/GoogleLogin";

const features = [
  { title: "One click", text: "Sign in without filling out any forms." },
  {
    title: "Safe",
    text: "Your Google password is never shared with this app.",
  },
  { title: "Simple", text: "One less password to remember." },
];

export default function Home() {
  return (
    <div className="flex min-h-screen flex-col bg-[#e9efff] text-[#14213d] dark:bg-[#0d1530] dark:text-[#eef2ff]">
      <main className="mx-auto grid w-full max-w-5xl flex-1 items-center gap-12 px-6 py-10 md:grid-cols-2">
        <section>
          <h1 className="text-5xl font-bold leading-tight tracking-tight">
            Your workspace is one click away
          </h1>
          <ul className="mt-8 space-y-5">
            {features.map((feature) => (
              <li
                key={feature.title}
                className="border-l-4 border-[#3157e0] pl-4"
              >
                <h2 className="text-lg font-semibold">{feature.title}</h2>
                <p className="opacity-75">{feature.text}</p>
              </li>
            ))}
          </ul>
        </section>

        <section className="w-full max-w-sm justify-self-center rounded-3xl border-2 border-current bg-white p-8 shadow-[10px_10px_0_#3157e0] dark:bg-[#16214a]">
          <h2 className="text-3xl font-bold leading-tight">
            Sign in to your account
          </h2>
          <p className="mt-3 opacity-75">
            No new password needed. Just use your Google account.
          </p>
          <GoogleLogin />
        </section>
      </main>
    </div>
  );
}