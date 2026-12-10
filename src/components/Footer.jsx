function Footer({ articleCount }) {
  return (
    <footer className="footer">
      <span>Made for curious minds.</span>
      <span>{articleCount} articles <span className="footer-separator">·</span> Updated just now</span>
    </footer>
  )
}

export default Footer
