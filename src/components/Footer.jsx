import React from 'react';
import { Github, Linkedin, Twitter, Heart } from 'lucide-react';

export const Footer = () => {
  return (
    <footer className="bg-gray-900 dark:bg-black text-gray-300 py-12">
      <div className="max-w-7xl mx-auto px-4">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8 mb-8">
          <div>
            <h3 className="font-bold text-white mb-4">AI Career Roadmap</h3>
            <p className="text-sm text-gray-400">
              Personalized learning paths for every career goal
            </p>
          </div>

          <div>
            <h4 className="font-semibold text-white mb-4">Product</h4>
            <ul className="space-y-2 text-sm">
              <li><a href="#features" className="hover:text-blue-400 transition-colors">Features</a></li>
              <li><a href="#careers" className="hover:text-blue-400 transition-colors">Careers</a></li>
              <li><a href="#pricing" className="hover:text-blue-400 transition-colors">Pricing</a></li>
            </ul>
          </div>

          <div>
            <h4 className="font-semibold text-white mb-4">Resources</h4>
            <ul className="space-y-2 text-sm">
              <li><a href="#docs" className="hover:text-blue-400 transition-colors">Documentation</a></li>
              <li><a href="#blog" className="hover:text-blue-400 transition-colors">Blog</a></li>
              <li><a href="#support" className="hover:text-blue-400 transition-colors">Support</a></li>
            </ul>
          </div>

          <div>
            <h4 className="font-semibold text-white mb-4">Follow Us</h4>
            <div className="flex gap-4">
              <a href="#github" className="hover:text-blue-400 transition-colors">
                <Github size={20} />
              </a>
              <a href="#linkedin" className="hover:text-blue-400 transition-colors">
                <Linkedin size={20} />
              </a>
              <a href="#twitter" className="hover:text-blue-400 transition-colors">
                <Twitter size={20} />
              </a>
            </div>
          </div>
        </div>

        <div className="border-t border-gray-800 pt-8">
          <div className="flex flex-col md:flex-row justify-between items-center text-sm text-gray-400">
            <p className="flex items-center gap-1">
              Made with <Heart size={16} className="text-red-500" /> by AI Roadmap Team
            </p>
            <p>&copy; 2024 AI Career Roadmap Generator. All rights reserved.</p>
          </div>
        </div>
      </div>
    </footer>
  );
};
