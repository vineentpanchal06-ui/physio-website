export type ServiceIcon =
  | "back"
  | "neck"
  | "knee"
  | "sports"
  | "post-surgery"
  | "geriatric";

export type Service = {
  slug: string;
  title: string;
  summary: string;
  description: string;
  focus: string[];
  icon: ServiceIcon;
};

export const services: Service[] = [
  {
    slug: "back-pain",
    title: "Back Pain",
    summary:
      "Assessment and hands-on treatment for lower and upper back pain, with a home exercise plan you can keep up with.",
    description:
      "Back pain is rarely just about the spine. We look at how you move, sit, lift and sleep, then build a plan around the activities that matter to you.",
    focus: [
      "Movement and posture assessment",
      "Hands-on treatment and guided exercise",
      "Practical advice for sitting, lifting and sleeping",
    ],
    icon: "back",
  },
  {
    slug: "neck-pain",
    title: "Neck Pain",
    summary:
      "Relief and mobility work for neck stiffness, desk-related strain and recurring neck discomfort.",
    description:
      "Long hours at a desk or on a phone can leave the neck tight and painful. Treatment combines hands-on care with simple changes to your daily setup.",
    focus: [
      "Neck mobility and muscle assessment",
      "Manual therapy and targeted exercise",
      "Desk, screen and pillow guidance",
    ],
    icon: "neck",
  },
  {
    slug: "knee-pain",
    title: "Knee Pain",
    summary:
      "Treatment for knee pain, stiffness and weakness caused by arthritis, injury or everyday wear.",
    description:
      "Knee pain affects walking, stairs and confidence. We work on strength around the knee and hip, plus movement patterns that reduce strain.",
    focus: [
      "Strength and mobility assessment",
      "Progressive strengthening programme",
      "Walking, stairs and daily activity guidance",
    ],
    icon: "knee",
  },
  {
    slug: "sports-injury",
    title: "Sports Injury",
    summary:
      "Rehabilitation for sprains, strains and overuse injuries, with a plan to return to sport safely.",
    description:
      "Whether you play recreationally or train regularly, the aim is a controlled return to your sport — not just pain relief at rest.",
    focus: [
      "Injury assessment and movement screening",
      "Strength, control and loading progressions",
      "Return-to-sport guidance",
    ],
    icon: "sports",
  },
  {
    slug: "post-surgery-rehabilitation",
    title: "Post-Surgery Rehabilitation",
    summary:
      "Structured rehabilitation after orthopaedic surgery, coordinated with your surgeon’s instructions.",
    description:
      "Recovery after surgery follows a timeline. We work within your surgeon’s protocol and adjust the pace to your healing and your goals.",
    focus: [
      "Post-operative movement and swelling care",
      "Safe strengthening and mobility work",
      "Progress checks and activity guidance",
    ],
    icon: "post-surgery",
  },
  {
    slug: "geriatric-physiotherapy",
    title: "Geriatric Physiotherapy",
    summary:
      "Gentle, home-based physiotherapy for older adults working on mobility, balance and confidence.",
    description:
      "For many older adults, the goal is staying independent at home. Sessions focus on safe movement, strength and confidence with everyday tasks.",
    focus: [
      "Mobility and balance assessment",
      "Gentle strength and walking practice",
      "Fall-risk and home-safety advice",
    ],
    icon: "geriatric",
  },
];

export const serviceSlugs = services.map((service) => service.slug);

/** Used by the enquiry form, including an option for people who are unsure. */
export const serviceOptions = [
  ...services.map((service) => ({ value: service.slug, label: service.title })),
  { value: "not-sure", label: "Not sure yet — please advise" },
];

export const allServiceValues = [
  ...serviceSlugs,
  "not-sure",
] as const;

export function getServiceLabel(slug: string) {
  return serviceOptions.find((option) => option.value === slug)?.label ?? slug;
}
