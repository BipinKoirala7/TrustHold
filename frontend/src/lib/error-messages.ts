type ErrorT = {
  title: string;
  description: string;
};

export const errorMessages = {
  oauth: {
    title: "Google sign-in failed",
    description:
      "We couldn't sign you in with Google. Please try again or use your email and password.",
  },
  wrong_provider: {
    title: "Email already registered",
    description:
      "This email already has an account. Please log in with your email and password.",
  },
  role: {
    title: "Choose a role first",
    description:
      "Select your role on the sign-up page, then continue with Google.",
  },
  internal: {
    title: "Something went wrong",
    description:
      "We couldn't complete your sign-in. Please try again in a moment.",
  },
  default: {
    title: "Something went wrong",
    description: "Please try again.",
  },
} as const satisfies Record<string, ErrorT>;

export type ErrorKey = keyof typeof errorMessages | (string & {});
