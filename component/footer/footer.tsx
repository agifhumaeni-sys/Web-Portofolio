import Link from "next/link";
import Image from "next/image";

const Footer = () => {
  return (
    <footer className="bg-gray-900">
      <div className="max-w-7xl mx-auto px-4 w-full py-10 md:py-16">
        <div className="grid grid-cols-3 gap-7">
          <div>
            <Link href="/" className="mb-10 block">
              <Image src="/logo.png" width={128} height={49} alt="logo" />
            </Link>
            <p className="text-gray-400">
              Lorem, ipsum dolor sit amet consectetur adipisicing elit. Ex
              earum, alias perferendis tempore ipsa quae!
            </p>
          </div>
          <div className="flex gap-20">
            <div className="flex-1 md:flex-none">
              <h4 className="mb-8 text-xl font-semibold text-white">Links</h4>
              <ul className="list-item space-y-5 text-gray-400">
                <li>
                  <Link href="/">Home</Link>
                </li>
                <li>
                  <Link href="/about">About Us</Link>
                </li>
                <li>
                  <Link href="/room">Rooms</Link>
                </li>
                <li>
                  <Link href="/contatc">Contact Us</Link>
                </li>
              </ul>
            </div>
            <div className="flex-1 md:flex-none">
              <h4 className="mb-8 text-xl font-semibold text-white">Indeks</h4>
              <ul className="list-item space-y-5 text-gray-400">
                <li>
                  <Link href="/">Home</Link>
                </li>
                <li>
                  <Link href="/about">About Us</Link>
                </li>
                <li>
                  <Link href="/room">Rooms</Link>
                </li>
                <li>
                  <Link href="/contatc">Contact Us</Link>
                </li>
              </ul>
            </div>
          </div>
          <div className="">
            <h4 className="mb-8 text-xl font-semibold text-white">
              Newsletters
            </h4>
            <p className="text-gray-400">
              Lorem ipsum dolor sit amet consectetur adipisicing.
            </p>
            <form action="/" className="mt-5">
              <div className="mb-5">
                <input
                  type="text"
                  name="email"
                  className="w-full p-3 rounded-sm
                                bg-white"
                  placeholder="agifhumaeni@gmail.com"
                />
              </div>
              <button className="bg-orange-400 p-3 font-bold text-white w-full text-center rounded-sm hover:bg-orange-500">
                Abil Kurus
              </button>
            </form>
          </div>
        </div>
      </div>
      <div
        className="max-w-7xl mx-auto px-4 border-t border-gray-500
        py-8 text-center text-base text-gray-500"
      >
        &copy; Copyright 2025 | Coder Media | All Right Reserved
      </div>
    </footer>
  );
};

export default Footer;
