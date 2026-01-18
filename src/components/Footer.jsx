const Footer = () => {
  return (
    <footer className="bg-gradient-to-r from-gray-900 via-gray-800 to-gray-900 text-gray-300">
      <div className="max-w-6xl mx-auto px-4 py-8 text-center">
        <p className="text-sm tracking-wide">
          © {new Date().getFullYear()}{" "}
          <span className="font-semibold text-white">
            Jyoti Agarwal
          </span>
          . All rights reserved.
        </p>

        </div>
    </footer>
  );
};

export default Footer;
