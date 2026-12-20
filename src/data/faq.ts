// ============================================================
//  FREQUENTLY ASKED QUESTIONS
//  Edit, add or remove questions freely.
//  Only write things your business can really stand behind.
// ============================================================

export interface FAQItem {
  id: string
  question: string
  answer: string
}

export const faqs: FAQItem[] = [
  {
    id: 'services',
    question: 'Which pest control services do you offer?',
    answer:
      'We offer termite control, cockroach control, bed bug control, ant control, lizard control and rat control for homes in Hyderabad.',
  },
  {
    id: 'book',
    question: 'How can I book a service?',
    answer:
      'Simply tap the WhatsApp button or call us. Tell us which pest problem you have and the size of your home, and we will share the details with you.',
  },
  {
    id: 'price',
    question: 'How much does pest control cost?',
    answer:
      'The cost depends on the type of pest and the size of your home, such as 1 BHK, 2 BHK, 3 BHK or above. Please see our pricing section, or call or WhatsApp us to confirm.',
  },
  {
    id: 'prepare',
    question: 'How should I prepare my home before the service?',
    answer:
      'Our team will guide you before the visit. In general, it helps to keep food covered, clear the areas to be treated and keep children and pets away from those areas. Please ask us for exact instructions for your service.',
  },
  {
    id: 'kids-pets',
    question: 'Is the treatment safe for children and pets?',
    answer:
      'Please speak to us about your family and pets when you book. We will explain the precautions to follow, such as when it is safe to re-enter treated areas.',
  },
  {
    id: 'duration',
    question: 'How long does a service take?',
    answer:
      'The time depends on the type of pest and the size of your home. Our team can give you an idea when you contact us.',
  },
  {
    id: 'areas',
    question: 'Which areas do you serve?',
    answer:
      'We serve homes in Hyderabad. Please call or WhatsApp us with your area to confirm that we can visit you.',
  },
  {
    id: 'repeat',
    question: 'What if the pests come back?',
    answer:
      'Please contact us and tell us what you are seeing. We will discuss the next steps with you.',
  },
]