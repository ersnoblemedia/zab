export function welcomeEmailTemplate(name?: string) {
  return `<div>Welcome to Zabbot, ${name || "Learner"}!</div>`;
}

export function WelcomeEmail({ name }: { name?: string }) {
  return welcomeEmailTemplate(name);
}
