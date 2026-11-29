// Shared shapes for all site content. Later, the Google Sheet rows map onto these.
export type Visibility = {
  visible: boolean; // false = hidden everywhere on the site
  order: number;    // lower number shows first
};

export type Service = Visibility & {
  id: string;
  icon: string;
  title: string;
  description: string;
  points: string[];
  isNew?: boolean;
};

export type Faq = Visibility & {
  id: string;
  question: string;
  answer: string;
};

export type Stat = Visibility & { id: string; value: string; label: string };

export type TextCard = Visibility & {
  id: string;
  icon?: string;
  title: string;
  description: string;
};
