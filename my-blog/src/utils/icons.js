// 按需导入 lucide-react 图标，避免打包全部 300+ 图标
import {
  Sparkles,
  MapPin,
  Code2,
  Cake,
  Camera,
  Globe,
  GraduationCap,
  Briefcase,
  Compass,
  PenTool,
  Coffee,
  Palette,
  FileCode,
  Server,
  Mail,
  GitPullRequest,
  AtSign,
  Rss,
  ChevronDown,
  Moon,
  Sun,
  Star,
  Circle,
} from 'lucide-react'

// Github 在 lucide-react 中叫 GitPullRequest
const Github = GitPullRequest

// 图标映射表
export const iconMap = {
  Sparkles,
  MapPin,
  Code2,
  Cake,
  Camera,
  Globe,
  GraduationCap,
  Briefcase,
  Compass,
  PenTool,
  Coffee,
  Palette,
  FileCode,
  Server,
  Mail,
  Github,
  AtSign,
  Rss,
  ChevronDown,
  Moon,
  Sun,
  Star,
  Circle,
}

// 获取图标组件，找不到则返回默认 Star
export function getIcon(name) {
  return iconMap[name] ?? Star
}
