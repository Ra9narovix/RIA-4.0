import { Button } from "@/components/ui/Button";

export default function ContactPage() {
  return (
    <main className="max-w-xl mx-auto px-6 py-20">
      <h1 className="font-heading text-4xl mb-8 text-center">
        Contact Us
      </h1>

      <form className="space-y-6">
        <input
          type="text"
          placeholder="Your name"
          className="w-full p-3 border rounded-xl"
        />

        <input
          type="email"
          placeholder="Your email"
          className="w-full p-3 border rounded-xl"
        />

        <textarea
          placeholder="Your message"
          rows={5}
          className="w-full p-3 border rounded-xl"
        />

        <Button>Send Message</Button>
      </form>
    </main>
  );
}
