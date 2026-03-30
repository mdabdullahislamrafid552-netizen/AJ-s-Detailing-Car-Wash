export default function Footer() {
  return (
    <footer className="border-t border-white/10 py-12 px-6 bg-black">
      <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-center justify-between gap-6">
        <div className="flex flex-col items-center md:items-start gap-2">
          <img 
            src="https://i.imgur.com/rHoG1Xn.png" 
            alt="AJ's Detailing Logo" 
            className="h-20 md:h-28 w-auto mb-2" 
            referrerPolicy="no-referrer" 
          />
          <p className="text-gray-500 text-sm">Professional Mobile Detailing in Phoenix, AZ.</p>
        </div>
        
        <div className="flex items-center gap-6 text-sm text-gray-400">
          <a href="#" className="hover:text-accent transition-colors hover-target">Privacy Policy</a>
          <a href="#" className="hover:text-accent transition-colors hover-target">Terms of Service</a>
        </div>
        
        <div className="text-gray-500 text-sm">
          &copy; {new Date().getFullYear()} AJ's Detailing. All rights reserved.
        </div>
      </div>
    </footer>
  );
}
