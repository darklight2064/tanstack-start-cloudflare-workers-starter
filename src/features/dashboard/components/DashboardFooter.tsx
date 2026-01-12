/**
 * Dashboard Footer Component
 * Footer section with external links
 */

import { FileText, Github, Package } from "lucide-react";
import type { DashboardFooterProps } from "../types";

export function DashboardFooter({}: DashboardFooterProps) {
  return (
    <footer className="w-full text-center text-sm text-gray-500 py-4 mt-8">
      <div className="space-y-3">
        <div>Powered by better-auth-cloudflare</div>
        <div className="flex items-center justify-center gap-4">
          <a
            href="https://github.com/zpg6/better-auth-cloudflare"
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-1 hover:text-gray-700 transition-colors"
          >
            <Github size={16} />
            <span>GitHub</span>
          </a>
          <a
            href="https://www.npmjs.com/package/better-auth-cloudflare"
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-1 hover:text-gray-700 transition-colors"
          >
            <Package size={16} />
            <span>npm</span>
          </a>
          <a
            href="https://github.com/zpg6/better-auth-cloudflare"
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-1 hover:text-gray-700 transition-colors"
          >
            <FileText size={16} />
            <span>OpenAPI</span>
          </a>
        </div>
      </div>
    </footer>
  );
}
