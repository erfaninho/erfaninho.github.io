import { content } from "../content";
import { projectSlug } from "./projects";

export type GuideAction = { label: string; to?: string; href?: string; file?: string };
export type GuideSuggestion = { label: string; question: string };
export type GuideContext = { id: string; label: string; text: string; suggestions: GuideSuggestion[] };
export type GuideReply = { text: string; topic: string; actions: GuideAction[] };
export type ViewRegion = { id: string; top: number; bottom: number };

const suggestions = {
  work: { label: "Find a project", question: "Which projects should I look at?" },
  python: { label: "Python experience", question: "What Python backend experience does Erfan have?" },
  contact: { label: "Get in touch", question: "How can I contact Erfan?" },
};

const sections: Record<string, Omit<GuideContext, "id">> = {
  top: {
    label: "Welcome",
    text: "Hi, I’m Erfan’s portfolio guide. Looking for a Python or full-stack developer? Let me show you around.",
    suggestions: [suggestions.work, suggestions.python],
  },
  overview: {
    label: "About Erfan",
    text: "Backend engineering, with a research mindset. Ask me how Erfan’s software and data science backgrounds connect.",
    suggestions: [suggestions.python, { label: "His background", question: "Tell me about Erfan’s background." }],
  },
  projects: {
    label: "Selected work",
    text: "Sports analytics, tennis coaching, and commerce. Which side of Erfan’s work would you like to explore?",
    suggestions: [suggestions.work, suggestions.python],
  },
  experience: {
    label: "Work experience",
    text: "From Python backends to full-stack analytics. I can walk you through Erfan’s roles and what he built.",
    suggestions: [{ label: "His experience", question: "Walk me through Erfan’s work experience." }, suggestions.python],
  },
  studies: {
    label: "Education & research",
    text: "There’s a research story here, too: cognitive neuroimaging, data science, and experiments in virtual reality.",
    suggestions: [{ label: "The research", question: "What did Erfan study and research?" }, { label: "Why it matters", question: "How does his research background help his software work?" }],
  },
  skills: {
    label: "Tools & capabilities",
    text: "The tools follow the problem. Ask about Python and APIs, React interfaces, or integrating analysis services.",
    suggestions: [{ label: "His tech stack", question: "What is Erfan’s tech stack?" }, suggestions.python],
  },
  contact: {
    label: "Let’s talk",
    text: "Have a role or a project in mind? I can help you find the right contact details and a useful project to discuss.",
    suggestions: [suggestions.contact, { label: "Get the résumé", question: "Where can I find Erfan’s résumé?" }],
  },
};

const projectIntros: Record<string, string> = {
  "motion-dynamics": "This is Motion Dynamics: sports data made understandable. Ask about Erfan’s C#, FastAPI, and React work here.",
  teknik: "Teknik helps players review their tennis serve. Erfan built the mobile app and backend integration. Want the details?",
  rastaar: "You’re looking at Rastaar. Think seller workflows, secure access, and AI artwork, connected through Python backends.",
};

export function getGuideContext(id: string): GuideContext {
  if (id.startsWith("project:")) {
    const slug = id.slice(8);
    const project = content.projects.find((item) => projectSlug(item.name) === slug);
    if (project) return {
      id, label: project.name,
      text: projectIntros[slug] ?? project.summary,
      suggestions: [
        { label: "His contribution", question: "What did Erfan personally build in " + project.name + "?" },
        { label: "The tech stack", question: "What technologies did Erfan use in " + project.name + "?" },
      ],
    };
  }
  const section = sections[id] ?? sections.top!;
  return { id: sections[id] ? id : "top", ...section };
}

// Use the visible page rather than the URL: visitors can scroll without changing the hash.
export function contextForViewport(height: number, regions: ViewRegion[], cards: ViewRegion[]): string {
  const anchor = Math.max(120, height * 0.46);
  const visible = regions.filter((region) => region.bottom > 100 && region.top < height);
  const region = visible.find((item) => item.top <= anchor && item.bottom > anchor)
    ?? visible.sort((a, b) => Math.abs(a.top - anchor) - Math.abs(b.top - anchor))[0];
  if (region?.id !== "projects") return region?.id ?? "top";
  // A later overlapping card is painted above an earlier pinned card.
  const active = cards.filter((card) => card.top <= anchor && card.bottom > anchor).at(-1);
  return active ? "project:" + active.id : "projects";
}

const projectAliases: Record<string, RegExp> = {
  "motion-dynamics": /\bmotion\s*dynamics\b|\bsports\s+analytics\b/,
  teknik: /\bteknik\b|\brally\s*form\b|\btennis\b|\baimocap\b/,
  rastaar: /\brastaar\b|\bmgc\b|\bnft\b|\bstable\s+diffusion\b/,
  "e-commerce-platform": /\be[ -]?commerce\b|\bonline\s+shop\b/,
  "reservation-system": /\breservation\b|\bbutterfly\b|\bbooking\b/,
  "medical-data-dapp": /\bmedical\b|\bdapp\b|\bethereum\b/,
};

export function answerPortfolioQuestion(question: string, contextId: string, lastTopic: string | undefined, email: string): GuideReply {
  const query = question.normalize("NFKD").replace(/\p{Diacritic}/gu, "").toLowerCase().replace(/[’‘]/g, "'").replace(/\s+/g, " ").trim();
  const context = getGuideContext(contextId);
  const reply = (text: string, topic = context.id, actions: GuideAction[] = []): GuideReply => ({ text, topic, actions });
  const contact: GuideAction = { label: "Contact Erfan", to: "/contact" };

  if (/\b(salary|salary range|visa|sponsor|sponsorship|available|availability|start date|relocate|relocation|remote|remotely|rate|notice period)\b/.test(query)) {
    return reply("I don’t have confirmed details about Erfan’s availability, working arrangements, or compensation. You can ask him directly about the role you have in mind.", "contact", [contact]);
  }
  if (/\b(contact|email|reach|touch|message him|linkedin|github)\b/.test(query)) {
    return reply("You can reach Erfan at " + email + ". His contact page also has his GitHub and LinkedIn profiles. Tell him a little about the role, team, or technical problem.", "contact", [contact, { label: "Email Erfan", href: "mailto:" + email }]);
  }
  if (/\b(resume|résumé|cv|curriculum)\b/.test(query)) {
    return reply("You can open Erfan’s résumé here. His project pages add more detail about his individual contributions and the technologies he used.", "experience", [{ label: "Open résumé", file: "resume.pdf" }]);
  }
  if (/^(thanks|thank you|cheers|great|cool|nice|awesome)[!. ]*$/.test(query)) {
    return reply("You’re welcome. Keep exploring, or ask me about another part of Erfan’s work.");
  }
  if (/^(hi|hello|hey)(?: there)?[!.? ]*$|^(good morning|good afternoon|how are you)[!.? ]*$/.test(query)) {
    return reply("Hi! I’m the guide to Erfan’s portfolio. " + context.text.replace(/^Hi, I’m Erfan’s portfolio guide\. /, "") + " What would you like to know?");
  }
  if (/\b(who are you|are you real|are you erfan|are you ai|a bot|chatbot|human|live chat|this guide|this avatar|how do you work|what can you do|what do you do)\b/.test(query)) {
    return reply("I’m an interactive guide to Erfan’s portfolio, represented by a 3D avatar based on his portrait. I answer from the information on this site; this isn’t a live conversation with Erfan. You can reach him through the contact page.", context.id, [contact]);
  }
  if (/\b(who is erfan|who is he|about erfan|about himself|introduce erfan|quick summary)\b/.test(query) && !/\b(project|background)\b/.test(query)) {
    return reply("Erfan is a Python developer and full-stack builder. " + content.about.bullets[0] + " " + content.about.bullets[2], "overview", [{ label: "See his work", to: "/?s=projects" }, contact]);
  }
  if (/\b(location|located)\b|\bwhere\b.*\b(based|live|lives)\b|\bwhere (does|did) (he|erfan) work\b|\bwhere is (he|erfan) (working|from)\b/.test(query)) {
    const role = content.workExperience.find((job) => job.company === "Motion Dynamics");
    return reply((role?.location ? "Erfan’s Motion Dynamics role is listed in " + role.location + ". " : "") + "For his current location or preferred working arrangements, it’s best to ask him directly.", "contact", [contact]);
  }
  if (/^(yes(?: please)?|sure|please|go on)[!.? ]*$/.test(query)) {
    return answerPortfolioQuestion("Tell me more", context.id, lastTopic, email);
  }

  const explicit = content.projects.filter((item) => projectAliases[projectSlug(item.name)]?.test(query));
  if (explicit.length > 1 && /\b(compare|difference|versus|vs|both|between)\b/.test(query)) {
    return reply(explicit.map((item) => item.name + ": " + item.role + ". " + item.summary).join("\n\n"), "projects",
      explicit.map((item) => ({ label: "Explore " + item.name, to: "/work/" + projectSlug(item.name) })));
  }
  const contextualProject = [context.id, lastTopic ?? ""].find((id) => id.startsWith("project:"));
  const followup = /\b(this|here|it|that|more|contribution|personally|role|built|build|technology|technologies|tools|used|stack|backend|back-end|feature|outcome|result|model|screenshot|illustration)\b/.test(query)
    && !/\b(overall|across|in general|experience|career)\b/.test(query);
  const project = explicit[0] ?? (followup && contextualProject
    ? content.projects.find((item) => projectSlug(item.name) === contextualProject.slice(8)) : undefined);
  if (project) {
    const topic = "project:" + projectSlug(project.name);
    const actions = [{ label: "Explore " + project.name, to: "/work/" + projectSlug(project.name) }];
    if (/\b(screenshot|illustration|image|real capture|concept)\b/.test(query)) {
      return reply(project.name === "Motion Dynamics"
        ? "Motion Dynamics is shown with a real reporting-interface capture. The project page explains Erfan’s work across the backend services, charts, and 3D movement interface."
        : "The " + project.name + " cover is labelled as an illustration, rather than an authentic product screenshot. The contribution and implementation details describe Erfan’s work.", topic, actions);
    }
    if (project.name === "Teknik" && /\b(model|ai|aimocap|analysis|built|personally|contribution|role)\b/.test(query)) {
      return reply("Erfan built the React Native/Expo mobile app and the backend integration using TypeScript and LoopBack 4. AIMOCAP provides the serve-analysis service; he did not build the analysis model. The app connects video uploads, phase scores, coaching feedback, professional comparisons, and session history.", topic, actions);
    }
    if (/\b(technolog|technologies|stack|language|framework|tools|used|use)\b/.test(query)) {
      return reply(project.name + " uses " + project.tags.join(", ") + ". " + project.highlights[0], topic, actions);
    }
    if (/\b(result|outcome|impact|enable|benefit)\b/.test(query)) {
      return reply(project.outcome + " " + project.highlights.slice(0, 2).join(" "), topic, actions);
    }
    return reply(project.name + " — " + project.role + ".\n\n" + project.highlights.join(" "), topic, actions);
  }

  if (/\b(python|django|fastapi|back[ -]?end|apis?|server)\b/.test(query)) {
    const rastaar = content.projects.find((item) => item.name === "Rastaar")!;
    return reply("Erfan’s Python experience includes Django and FastAPI at Rastaar, a Django/PostgreSQL commerce platform, and a Django REST booking system. At Motion Dynamics, he also works with FastAPI alongside C# services and React.\n\n" + rastaar.highlights[0], "skills", [{ label: "Rastaar backend work", to: "/work/rastaar" }, { label: "Commerce project", to: "/work/e-commerce-platform" }]);
  }
  if (/\b(study|studies|studied|education|university|degree|master|research|neuroscience|neuroimaging|data science|background|vr|virtual reality)\b/.test(query)) {
    const studies = content.studies.map((study) => study.title + " at " + study.place + " (" + study.period + "). " + study.details).join("\n\n");
    return reply(studies + (/\b(help|connect|matter|software)\b/.test(query)
      ? "\n\nThis background brings experimentation, data analysis, and attention to how people interpret information into his engineering work." : ""), "studies", [{ label: "Education & research", to: "/?s=studies" }]);
  }
  if (/\b(experience|career|jobs|roles|worked|companies|history)\b/.test(query)) {
    return reply(content.workExperience.slice(0, 3).map((job) => job.company + " — " + job.title + (job.period ? ", " + job.period : "") + ". " + job.summary).join("\n\n"), "experience", [{ label: "Work history", to: "/?s=experience" }]);
  }
  if (/\b(stack|skill|skills|tech|technology|technologies|tools|react|frontend|front-end|full[ -]?stack|typescript)\b|c#/.test(query)) {
    return reply("Backend: " + content.skills[0]!.items.join(", ") + ".\n\nInterfaces: " + content.skills[1]!.items.join(", ") + ".\n\nFor a full-stack example, explore Motion Dynamics; for mobile and service integration, explore Teknik.", "skills", [{ label: "Motion Dynamics", to: "/work/motion-dynamics" }, { label: "Teknik", to: "/work/teknik" }]);
  }
  if (/\b(project|projects|work|portfolio|tour|hire|hiring|show|recommend|fit)\b/.test(query)) {
    return reply("Start with Motion Dynamics for full-stack sports analytics, Teknik for mobile and backend integration, and Rastaar for Python/Django/FastAPI commerce systems. Those three projects show different sides of Erfan’s engineering work.", "projects", content.projects.filter((item) => item.featured).map((item) => ({ label: item.name, to: "/work/" + projectSlug(item.name) })));
  }
  if (/\b(more|this|here|section|tell me)\b/.test(query)) {
    const detail: Record<string, string> = { top: "Who is Erfan?", overview: "Who is Erfan?", projects: "Which projects should I look at?", studies: "education", experience: "work experience", skills: "tech stack", contact: "How can I contact Erfan?" };
    if (detail[context.id]) return answerPortfolioQuestion(detail[context.id]!, context.id, undefined, email);
    return reply(context.text, context.id, [{ label: "Explore the work", to: "/?s=projects" }, contact]);
  }
  return reply("I don’t have information about that in this portfolio. I can help with Erfan’s projects, contributions, Python and full-stack experience, education, or contact details. Try one of the suggestions below.", context.id, []);
}
