export const metadata = {
  title: "Free Movie Tickets Online",
  description: "Book free movie tickets online with ease."
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body style={{ margin: 0, fontFamily: "Arial, sans-serif", backgroundColor: "#F8F9FA", color: "#2E4053" }}>
        <header style={{ backgroundColor: "#FF5733", padding: "20px", textAlign: "center", color: "#FFF" }}>
          <h1>Free Movie Tickets Online</h1>
          <nav>
            <a href="/" style={{ margin: "0 15px", color: "#FFF" }}>Home</a>
            <a href="/movies" style={{ margin: "0 15px", color: "#FFF" }}>Movies</a>
            <a href="/book-tickets" style={{ margin: "0 15px", color: "#FFF" }}>Book Tickets</a>
            <a href="/how-it-works" style={{ margin: "0 15px", color: "#FFF" }}>How It Works</a>
            <a href="/login-register" style={{ margin: "0 15px", color: "#FFF" }}>Login/Register</a>
            <a href="/faq" style={{ margin: "0 15px", color: "#FFF" }}>FAQ</a>
            <a href="/contact-us" style={{ margin: "0 15px", color: "#FFF" }}>Contact Us</a>
          </nav>
        </header>
        <main>
          {children}
        </main>
        <footer style={{ backgroundColor: "#2E4053", color: "#FFF", textAlign: "center", padding: "10px" }}>
          <p>© 2023 Free Movie Tickets Online | <a href="/privacy-policy" style={{ color: "#FF5733" }}>Privacy Policy</a> | <a href="/terms-of-service" style={{ color: "#FF5733" }}>Terms of Service</a></p>
        </footer>
      </body>
    </html>
  );
}