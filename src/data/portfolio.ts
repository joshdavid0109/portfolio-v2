import dx1 from "../assets/dx1.png";
import dx2 from "../assets/dx2.png";
import dx3 from "../assets/dx3.png";
import ap1 from "../assets/ap1.png";
import ap2 from "../assets/ap2.png";
import ap3 from "../assets/ap3.png";
import ap4 from "../assets/ap4.png";
import ap5 from "../assets/ap5.png";
import lm1 from "../assets/lm1.png";
import lm2 from "../assets/lm2.png";
import lm3 from "../assets/lm3.png";
import lm4 from "../assets/lm4.png";
import lm5 from "../assets/lm5.png";
import m1 from "../assets/1.png";
import m2 from "../assets/2.png";
import m3 from "../assets/3.png";
import m4 from "../assets/4.png";
import bpxw from "../assets/bpx-w.png";
import st1 from "../assets/st1.png";
import st2 from "../assets/st2.png";
import st3 from "../assets/st3.png";
import vn1 from "../assets/vn/01-dashboard.png";
import vn2 from "../assets/vn/02-studio.png";
import vn3 from "../assets/vn/03-review.png";
import vn4 from "../assets/vn/04-questions-dialog.png";
import vn5 from "../assets/vn/05-profile.png";
import vn6 from "../assets/vn/06-answers.png";
import vn7 from "../assets/vn/07-documents.png";
import vn8 from "../assets/vn/08-redacted.png";
import vn9 from "../assets/vn/09-template.png";
import vn10 from "../assets/vn/10-builder.png";
import vn11 from "../assets/vn/11-mobile.png";
import vn12 from "../assets/vn/12-report.png";
import vn13 from "../assets/vn/13-users.png";
import vn14 from "../assets/vn/14-activity.png";
import vn15 from "../assets/vn/15-signin.png";
import profile from "./profile.json";

export interface Project {
    id: string;
    title: string;
    desc: string;
    tech: string;
    gallery?: string[];
    liveUrl?: string;
    repoUrl?: string;
}

export interface Tech {
    name: string;
    icon: string;
}

export interface SkillGroup {
    title: string;
    skills: string[];
}

/** Images for each project in profile.json, by project id. */
const galleries: Record<string, string[]> = {
    "veteran-nexus": [vn1, vn2, vn3, vn4, vn5, vn6, vn7, vn8, vn9, vn10, vn11, vn12, vn13, vn14, vn15],
    "dxplorer": [dx1, dx2, dx3, m1],
    "astoria-prime": [ap2, ap5, ap3, ap4, ap1],
    "loan-management": [lm1, lm2, lm3, lm4, lm5, m4],
    "blue-phoenix": [m2, m3, bpxw],
    "roberta-sdg": [st1, st2, st3],
};

/**
 * The text lives in profile.json, which the chatbot (api/chat.js) reads too, so the site and
 * the chatbot always say the same thing. Edit it there.
 */
export const portfolioData = {
    ...profile,
    projects: (profile.projects as Project[]).map((project) => ({ ...project, gallery: galleries[project.id] })),
    techIcons: [
        { name: 'Java', icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/java/java-original.svg' },
        { name: 'JavaScript', icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/javascript/javascript-original.svg' },
        { name: 'TypeScript', icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/typescript/typescript-original.svg' },
        { name: 'Python', icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/python/python-original.svg' },
        { name: 'React', icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/react/react-original.svg' },
        { name: 'Laravel', icon: 'https://cdn.simpleicons.org/laravel/FF2D20' },
        { name: 'PostgreSQL', icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/postgresql/postgresql-original.svg' },
        { name: 'Firebase', icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/firebase/firebase-plain.svg' },
        { name: 'n8n', icon: 'https://cdn.simpleicons.org/n8n/EF6C00' },
    ]
};
