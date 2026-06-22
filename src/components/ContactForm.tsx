import { useRef, useState } from "react"
import emailjs from "@emailjs/browser"

export default function ContactForm() {
  const formRef = useRef<HTMLFormElement>(null)

  const [loading, setLoading] = useState(false)
  const [success, setSuccess] = useState(false)
  const [error, setError] = useState("")

  const sendEmail = async (
    e: React.FormEvent<HTMLFormElement>
  ) => {
    e.preventDefault()

    if (!formRef.current || loading) return

    const website =
      formRef.current.elements.namedItem(
        "website"
      ) as HTMLInputElement

    // Honeypot spam protection
    if (website?.value) return

    try {
      setLoading(true)
      setSuccess(false)
      setError("")

      await emailjs.sendForm(
        import.meta.env.VITE_EMAILJS_SERVICE_ID,
        import.meta.env.VITE_EMAILJS_TEMPLATE_ID,
        formRef.current,
        {
          publicKey:
            import.meta.env.VITE_EMAILJS_PUBLIC_KEY,
        }
      )

      setSuccess(true)
      formRef.current.reset()
    } catch (err) {
      console.error(err)
      setError("Unable to send email")
    } finally {
      setLoading(false)
    }
  }

  return (
    <section className="max-w-xl mx-auto">
      <h2 className="text-3xl font-bold mb-6">
        Contact Me
      </h2>

      <form
        ref={formRef}
        onSubmit={sendEmail}
        className="space-y-4"
      >
        <input
          name="name"
          type="text"
          required
          disabled={loading}
          placeholder="Your Name"
          className="
            w-full
            rounded-xl
            border
            p-3
          "
        />

        <input
          name="reply_to"
          type="email"
          required
          disabled={loading}
          placeholder="Your Email"
          className="
            w-full
            rounded-xl
            border
            p-3
          "
        />

        <textarea
          name="message"
          rows={6}
          required
          disabled={loading}
          placeholder="Your Message"
          className="
            w-full
            rounded-xl
            border
            p-3
          "
        />

        {/* Hidden anti-spam field */}
        <input
          type="text"
          name="website"
          tabIndex={-1}
          autoComplete="off"
          className="hidden"
        />

        <button
          type="submit"
          disabled={loading}
          className="
            w-full
            rounded-xl
            bg-violet-600
            py-3
            text-white
            disabled:opacity-50
          "
        >
          {loading
            ? "Sending..."
            : "Send Message"}
        </button>

        {success && (
          <p className="text-green-600">
            Email sent successfully ✅
          </p>
        )}

        {error && (
          <p className="text-red-600">
            {error}
          </p>
        )}
      </form>
    </section>
  )
}