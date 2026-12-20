import type { FaqItem } from "@/components/faq-list"
import { contact, faqs } from "@/lib/site"

export function homeFaqs(): FaqItem[] {
  return faqs
}

export function areaFaqs(placeName: string, county: string): FaqItem[] {
  return [
    {
      question: `Do you buy vinyl records in ${placeName}?`,
      answer: `Yes. I am Steven Gee of Pink Moon Records in Bottesford, NG13. If the records are in ${placeName}, ${county}, I will come and view them at your home.`,
    },
    {
      question: `Will you come to the house in ${placeName}?`,
      answer:
        "Yes. There is no shop. I come and view the records in the comfort of your own home. I would rather do that than have them posted to me.",
    },
    {
      question: "Do I need a full list of the records?",
      answer:
        "No. A rough idea of what is in the collection, or a few photos attached to the email, is plenty. I can come round and look.",
    },
    {
      question: `How do I get in touch from ${placeName}?`,
      answer: `Use the form on this page, or email ${contact.email}. I am happy to take a phone call too, on ${contact.phoneDisplay}. Tell me you are in ${placeName}.`,
    },
  ]
}

export function blogFaqs(): FaqItem[] {
  return [
    {
      question: "Who buys vinyl record collections?",
      answer:
        "I do. I am Steven Gee of Pink Moon Records in Bottesford, NG13. I buy vinyl for my own shelves, especially 1960s and 1970s rock, and other records too. I come to your home to view them.",
    },
    {
      question: "Do I need a full list before I write?",
      answer:
        "No. A rough idea of the collection, or a few photos, is enough. Any situation or quantity is always considered.",
    },
    {
      question: "How do I contact Steven Gee?",
      answer: `Use the form, or email ${contact.email}. I am happy to take a phone call too, on ${contact.phoneDisplay}. My card is also on the Post Office notice board in the High Street, Bottesford.`,
    },
  ]
}
