export default function Contact() {
  return (
    <section id="contact" className="py-20 px-6">
      <div className="max-w-2xl mx-auto text-center">
        <h2 className="text-3xl md:text-4xl font-medium mb-6">
          Let's talk.
        </h2>
        <p className="text-lg text-secondary-text mb-8">
          If you have a project in mind or want to discuss a technical challenge, reach out by email.
        </p>
        <a
          href="mailto:contact@example.com"
          className="inline-block text-lg text-accent hover:underline font-medium"
        >
          denis.g.serov@.gmail.com
        </a>
      </div>
    </section>
  )
}
