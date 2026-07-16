import Link from "next/link";
import Container from "./Container";

const navigation = [
  {
    label: "Archive",
    href: "/archive",
  },
  {
    label: "Artists",
    href: "/artists",
  },
  {
    label: "About",
    href: "/about",
  },
];

export default function Header() {
  return (
    <header className="border-b border-neutral-200">
      <Container>
        <div className="flex h-16 items-center justify-between">
          <Link href="/" className="text-lg font-semibold tracking-tight">
            Urban Canvas Project
          </Link>

          <nav>
            <ul className="flex items-center gap-8">
              {navigation.map((item) => (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    className=" relative
                                text-sm
                                text-neutral-600
                                transition-colors
                                hover:text-black
                                after:absolute
                                after:-bottom-1
                                after:left-0
                                after:h-[2px]
                                after:w-0
                                after:bg-black
                                after:transition-all
                                hover:after:w-full
                              "
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>
        </div>
      </Container>
    </header>
  );
}
