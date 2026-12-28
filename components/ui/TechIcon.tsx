import {
  Blocks,
  Bot,
  Braces,
  Cloud,
  Code2,
  Coffee,
  Compass,
  Container,
  Cpu,
  Database,
  GitBranch,
  Image as ImageIcon,
  Layers,
  MonitorSmartphone,
  Network,
  Package,
  Radio,
  Send,
  Server,
  ShieldCheck,
  Sparkles,
  Terminal,
  Webhook,
  Workflow,
  Zap,
} from "lucide-react";
import { GitHubIcon } from "@/components/ui/BrandIcons";

interface TechIconProps {
  iconKey: string;
  className?: string;
}

/**
 * Renders crisp technology brand SVGs and domain icons for technical skill tiles.
 * All icons are decorative (`aria-hidden="true"`).
 */
export function TechIcon({ iconKey, className = "h-5 w-5" }: TechIconProps) {
  switch (iconKey) {
    case "html5":
      return (
        <svg viewBox="0 0 24 24" fill="none" aria-hidden="true" className={className}>
          <path
            d="M4.5 3.5H19.5L18.1 18.2L12 20.5L5.9 18.2L4.5 3.5Z"
            stroke="currentColor"
            strokeWidth="1.55"
            strokeLinejoin="round"
          />
          <path
            d="M8.5 8H15.5L15.1 11H9L9.3 14.5L12 15.4L14.7 14.5L14.9 12.75"
            stroke="currentColor"
            strokeWidth="1.45"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      );
    case "css3":
      return (
        <svg viewBox="0 0 24 24" fill="none" aria-hidden="true" className={className}>
          <path
            d="M4.5 3.5H19.5L18.1 18.2L12 20.5L5.9 18.2L4.5 3.5Z"
            stroke="currentColor"
            strokeWidth="1.55"
            strokeLinejoin="round"
          />
          <path
            d="M8 8H15.5L12 11.25H15L14.6 15L12 15.8L9.4 15L9.2 13.5"
            stroke="currentColor"
            strokeWidth="1.45"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      );
    case "javascript":
      return (
        <svg viewBox="0 0 24 24" fill="none" aria-hidden="true" className={className}>
          <rect
            x="3"
            y="3"
            width="18"
            height="18"
            rx="3.5"
            stroke="currentColor"
            strokeWidth="1.6"
          />
          <path
            d="M10 10.5V15.5C10 16.4 9.4 17 8.4 17C7.7 17 7.1 16.65 6.8 16.1M17.2 11.5C16.7 11.1 16 10.9 15.2 11C14.3 11.1 13.8 11.65 13.8 12.35C13.8 13.15 14.6 13.45 15.5 13.75C16.5 14.05 17.3 14.45 17.3 15.45C17.3 16.45 16.4 17 15.2 17C14.2 17 13.5 16.65 13 16.15"
            stroke="currentColor"
            strokeWidth="1.45"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      );
    case "typescript":
      return (
        <svg viewBox="0 0 24 24" fill="none" aria-hidden="true" className={className}>
          <rect
            x="3"
            y="3"
            width="18"
            height="18"
            rx="3.5"
            stroke="currentColor"
            strokeWidth="1.6"
          />
          <path
            d="M7.25 11.25H11.5M9.375 11.25V17M17 11.75C16.4 11.35 15.6 11.2 14.9 11.35C14.1 11.5 13.7 12.1 13.75 12.75C13.8 13.5 14.6 13.8 15.4 14.05C16.35 14.35 17.15 14.7 17.15 15.6C17.15 16.55 16.3 17.15 15.2 17.15C14.35 17.15 13.65 16.85 13.15 16.4"
            stroke="currentColor"
            strokeWidth="1.5"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      );
    case "nextjs":
      return (
        <svg viewBox="0 0 24 24" fill="none" aria-hidden="true" className={className}>
          <circle cx="12" cy="12" r="9.5" stroke="currentColor" strokeWidth="1.6" />
          <path
            d="M8.75 16V8.25L16.5 18.25M15.25 8.25V13.25"
            stroke="currentColor"
            strokeWidth="1.6"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      );
    case "react":
      return (
        <svg viewBox="0 0 24 24" fill="none" aria-hidden="true" className={className}>
          <circle cx="12" cy="12" r="1.75" fill="currentColor" />
          <ellipse cx="12" cy="12" rx="9.5" ry="3.8" stroke="currentColor" strokeWidth="1.4" />
          <ellipse
            cx="12"
            cy="12"
            rx="9.5"
            ry="3.8"
            transform="rotate(60 12 12)"
            stroke="currentColor"
            strokeWidth="1.4"
          />
          <ellipse
            cx="12"
            cy="12"
            rx="9.5"
            ry="3.8"
            transform="rotate(120 12 12)"
            stroke="currentColor"
            strokeWidth="1.4"
          />
        </svg>
      );
    case "tailwind":
      return (
        <svg viewBox="0 0 24 24" fill="none" aria-hidden="true" className={className}>
          <path
            d="M7.5 10.5C8.3 7.5 10.2 6.5 12.5 7.2C13.9 7.6 14.7 8.8 15.9 9.2C17.2 9.6 18.4 9.1 19.2 7.8C18.4 10.8 16.5 11.8 14.2 11.1C12.8 10.7 12 9.5 10.8 9.1C9.5 8.7 8.3 9.2 7.5 10.5ZM4.8 16.2C5.6 13.2 7.5 12.2 9.8 12.9C11.2 13.3 12 14.5 13.2 14.9C14.5 15.3 15.7 14.8 16.5 13.5C15.7 16.5 13.8 17.5 11.5 16.8C10.1 16.4 9.3 15.2 8.1 14.8C6.8 14.4 5.6 14.9 4.8 16.2Z"
            stroke="currentColor"
            strokeWidth="1.5"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      );
    case "threejs":
      return (
        <svg viewBox="0 0 24 24" fill="none" aria-hidden="true" className={className}>
          <path
            d="M12 3.5L20 18.5H4L12 3.5Z"
            stroke="currentColor"
            strokeWidth="1.5"
            strokeLinejoin="round"
          />
          <path
            d="M8.5 11L12 18.5L15.5 11H8.5Z"
            stroke="currentColor"
            strokeWidth="1.3"
            strokeLinejoin="round"
          />
        </svg>
      );
    case "motion":
      return (
        <svg viewBox="0 0 24 24" fill="none" aria-hidden="true" className={className}>
          <path
            d="M4.5 6.5L9.5 17.5L14.5 6.5L19.5 17.5"
            stroke="currentColor"
            strokeWidth="1.75"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      );
    case "nodejs":
      return (
        <svg viewBox="0 0 24 24" fill="none" aria-hidden="true" className={className}>
          <path
            d="M12 2.75L19.75 7.25V16.75L12 21.25L4.25 16.75V7.25L12 2.75Z"
            stroke="currentColor"
            strokeWidth="1.55"
            strokeLinejoin="round"
          />
          <path
            d="M9.5 14.5V9.5L14.5 14.5V9.5"
            stroke="currentColor"
            strokeWidth="1.5"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      );
    case "vercel":
      return (
        <svg viewBox="0 0 24 24" fill="none" aria-hidden="true" className={className}>
          <path
            d="M12 4.5L20.25 18.75H3.75L12 4.5Z"
            stroke="currentColor"
            strokeWidth="1.6"
            strokeLinejoin="round"
          />
        </svg>
      );
    case "responsive":
      return <MonitorSmartphone className={className} aria-hidden="true" />;
    case "python":
      return <Code2 className={className} aria-hidden="true" />;
    case "code":
      return <Braces className={className} aria-hidden="true" />;
    case "java":
      return <Coffee className={className} aria-hidden="true" />;
    case "socketio":
      return <Radio className={className} aria-hidden="true" />;
    case "auth":
      return <ShieldCheck className={className} aria-hidden="true" />;
    case "supabase":
    case "vite":
      return <Zap className={className} aria-hidden="true" />;
    case "sql":
    case "database":
      return <Database className={className} aria-hidden="true" />;
    case "api":
      return <Webhook className={className} aria-hidden="true" />;
    case "server":
      return <Server className={className} aria-hidden="true" />;
    case "layers":
      return <Layers className={className} aria-hidden="true" />;
    case "git":
      return <GitBranch className={className} aria-hidden="true" />;
    case "github":
      return <GitHubIcon className={className} />;
    case "cloud":
      return <Cloud className={className} aria-hidden="true" />;
    case "docker":
      return <Container className={className} aria-hidden="true" />;
    case "vscode":
    case "terminal":
      return <Terminal className={className} aria-hidden="true" />;
    case "postman":
      return <Send className={className} aria-hidden="true" />;
    case "npm":
      return <Package className={className} aria-hidden="true" />;
    case "sparkles":
      return <Sparkles className={className} aria-hidden="true" />;
    case "workflow":
      return <Workflow className={className} aria-hidden="true" />;
    case "bot":
      return <Bot className={className} aria-hidden="true" />;
    case "media":
      return <ImageIcon className={className} aria-hidden="true" />;
    case "dsa":
      return <Network className={className} aria-hidden="true" />;
    case "oop":
      return <Blocks className={className} aria-hidden="true" />;
    case "swe":
      return <Compass className={className} aria-hidden="true" />;
    case "cpu":
    default:
      return <Cpu className={className} aria-hidden="true" />;
  }
}
