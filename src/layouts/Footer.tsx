import { ShieldCheck, Cpu, Users } from 'lucide-react'
import { FacebookIcon, LinkedinIcon, TwitterIcon } from '../components/Shared/BrandIcons'

export function Footer() {
  return (
    <footer className="mt-20 pt-10 pb-6 neumorphic-card rounded-none border-t border-gray-300">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center space-y-6">
        <p className="text-gray-600 text-sm">Developing the Future of Structural Health Monitoring.</p>

        <div className="flex flex-wrap justify-center items-center gap-x-8 gap-y-3 text-xs text-gray-500">
          <span className="flex items-center gap-1.5">
            <ShieldCheck className="w-4 h-4" />
            Reliable, Engineer-Reviewed Data
          </span>
          <span className="flex items-center gap-1.5">
            <Cpu className="w-4 h-4" />
            AI-Assisted Analysis
          </span>
          <span className="flex items-center gap-1.5">
            <Users className="w-4 h-4" />
            Built for Structural Engineers
          </span>
        </div>

        <div className="flex justify-center items-center space-x-4">
          <button className="neumorphic-button p-2 text-gray-500 hover:text-gray-900 rounded-xl">
            <FacebookIcon className="w-5 h-5" />
          </button>
          <button className="neumorphic-button p-2 text-gray-500 hover:text-gray-900 rounded-xl">
            <TwitterIcon className="w-5 h-5" />
          </button>
          <button className="neumorphic-button p-2 text-gray-500 hover:text-gray-900 rounded-xl">
            <LinkedinIcon className="w-5 h-5" />
          </button>
        </div>

        <p className="text-xs text-gray-400 pt-4">&copy; 2026 SHM Dashboard. All rights reserved.</p>
      </div>
    </footer>
  )
}
