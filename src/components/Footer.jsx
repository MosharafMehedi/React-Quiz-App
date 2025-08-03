const Footer = () => {
  return (
    <footer className="bg-gray-200 text-center py-6 mt-10 border-t">
      <div className="max-w-4xl mx-auto px-4">
        <p className="text-gray-700 font-medium">
          © {new Date().getFullYear()} Mosharaf Hossain. All rights reserved.
        </p>

        <div className="flex justify-center gap-5 mt-3 text-gray-600 text-xl">
          <a
            href="https://github.com/MosharafMehedi"
            target="_blank"
            rel="noopener noreferrer"
            className="hover:text-black"
          >
            <i className="fab fa-github"></i>
          </a>
          <a
            href="https://www.linkedin.com/in/mosharaf-hossain-102847277/"
            target="_blank"
            rel="noopener noreferrer"
            className="hover:text-blue-600"
          >
            <i className="fab fa-linkedin"></i>
          </a>
          <a
            href="https://www.facebook.com/crystal.mosharaf/"
            target="_blank"
            rel="noopener noreferrer"
            className="hover:text-blue-400"
          >
            <i className="fab fa-facebook"></i>
          </a>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
