
import Link from "next/link";

export default function Labs() {
  return (
    <div id="wd-labs">
      <h1>Labs</h1>

      <h2>Venkata Sai Teja Dhulipudi</h2>

      <a
        id="wd-github"
        href="https://github.com/dvstej/webdev-client"
        target="_blank"
        rel="noopener noreferrer"
      >
        My GitHub Repository
      </a>

      <p><a href="https://github.com/dvstej/webdev-server">Server GitHub Repository</a></p>
      <p><a href={process.env.NEXT_PUBLIC_HTTP_SERVER}>HTTP Server</a></p>
      <ul>
        <li>
          <Link href="/labs/lab1">Lab 1: HTML Examples</Link>
        </li>
        <li>
          <Link href="/labs/lab2">Lab 2: CSS Basics</Link>
        </li>
        <li>
          <Link href="/labs/lab3">Lab 3: JavaScript Fundamentals</Link>
        </li>
       
<li>
  <Link href="/labs/lab4" id="wd-lab4-link">
    Lab 4: Managing Client State
  </Link>
</li>

        <li>
          <Link href="/labs/lab5">Lab 5</Link>
        </li>
        <li>
          <Link href="/" id="wd-kambaz-link">
            Kambaz
          </Link>
        </li>
      </ul>
    </div>
  );
}
