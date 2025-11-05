import { FaGithub, FaTwitter, FaDiscord, FaLinkedin } from 'react-icons/fa';

const Footer = () => {
  const currentYear = new Date().getFullYear();

  const navigation = {
    main: [
      { name: 'Home', href: '/' },
      { name: 'Popular', href: '/popular' },
      { name: 'Categories', href: '/categories' },
      { name: 'New Post', href: '/new-post' },
    ],
    social: [
      {
        name: 'GitHub',
        href: 'https://github.com/yourusername/learnato-forum',
        icon: FaGithub,
      },
      {
        name: 'Twitter',
        href: 'https://twitter.com/yourusername',
        icon: FaTwitter,
      },
      {
        name: 'Discord',
        href: 'https://discord.gg/yourinvite',
        icon: FaDiscord,
      },
      {
        name: 'LinkedIn',
        href: 'https://linkedin.com/in/yourusername',
        icon: FaLinkedin,
      },
    ],
  };

  return (
    <footer className="bg-gray-800 mt-12">
      <div className="max-w-7xl mx-auto py-12 px-4 overflow-hidden sm:px-6 lg:px-8">
        <nav className="flex flex-wrap justify-center -mx-5 -my-2" aria-label="Footer">
          {navigation.main.map((item) => (
            <div key={item.name} className="px-5 py-2">
              <a
                href={item.href}
                className="text-base text-gray-300 hover:text-white transition-colors duration-200"
              >
                {item.name}
              </a>
            </div>
          ))}
        </nav>
        
        <div className="mt-8 flex justify-center space-x-6">
          {navigation.social.map((item) => (
            <a
              key={item.name}
              href={item.href}
              target="_blank"
              rel="noopener noreferrer"
              className="text-gray-400 hover:text-white transition-colors duration-200"
            >
              <span className="sr-only">{item.name}</span>
              <item.icon className="h-6 w-6" aria-hidden="true" />
            </a>
          ))}
        </div>
        
        <p className="mt-8 text-center text-base text-gray-400">
          &copy; {currentYear} Learnato. All rights reserved.
        </p>
        
        <div className="mt-4 text-center text-sm text-gray-500">
          <p>Made with ❤️ for the developer community</p>
          <p className="mt-1">Version 1.0.0</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
