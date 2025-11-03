export interface Service {
  img: string;
  title: string;
  description: string;
}

export interface FAQ {
  question: string;
  answer: string;
}

export interface Review {
  name: string;
  rating: number;
  comment: string;
}

export interface ContactInfo {
  title: string;
  description: string;
  address: string;
  phone: string;
  email: string;
  hours: {
    weekdays: string;
    weekends: string;
  };
  socialMedia: {
    facebook?: string;
    instagram?: string;
    twitter?: string;
  };
  mapEmbedUrl: string;
}

export interface StableData {
  aboutUs: {
    title: string;
    description: string;
    sections: Service[];
  };
  services: {
    title: string;
    description: string;
    sections: Service[];
  };
  faq: {
    title: string;
    questions: FAQ[];
  };
  reviews: {
    title: string;
    items: Review[];
  };
  contact: ContactInfo;
}
