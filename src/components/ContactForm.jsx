export default function ContactForm() {
  return (
    <form>
      <label>Name</label>
      <input name="name" />
      <label>Email</label>
      <input name="email" />
      <button type="submit">Send</button>
    </form>
  )
}
