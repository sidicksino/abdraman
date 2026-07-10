export interface Project {
  id: string;
  title: string;
  category: "mobile" | "web" | "backend";
  categoryLabel: string;
  description: string;
  technologies: string[];
  image: string;
  link?: string;
}

export interface Experience {
  id: string;
  type: "work" | "education";
  title: string;
  organization: string;
  period: string;
  description: string[];
  technologies?: string[];
}

export interface TechNode {
  id: string;
  name: string;
  layer: "presentation" | "business" | "persistence";
  icon: string;
  description: string;
  experience: string;
}

export interface Philosophy {
  number: string;
  title: string;
  description: string;
}

export interface TimelineItem {
  id: string;
  title: string;
  content: string;
  icon: string;
  year?: string;
}
