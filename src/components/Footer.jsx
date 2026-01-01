import React from 'react'

const Footer = () => {
  return (
    <div>
        <footer className="footer sm:footer-horizontal bg-neutral text-neutral-content p-10">
  <nav>
    <h6 className="footer-title">Categories</h6>
    <a className="link link-hover">General</a>
    <a className="link link-hover">World</a>
    <a className="link link-hover">Nation</a>
    <a className="link link-hover">Entertainment</a>
  </nav>
  <nav>
    <h6 className="footer-title">Popular</h6>
    <a className="link link-hover">Business</a>
    <a className="link link-hover">Technology</a>
    <a className="link link-hover">Sports</a>
    <a className="link link-hover">Science</a>
    <a className="link link-hover">Health</a>
  </nav>
</footer>
    </div>
  )
}

export default Footer