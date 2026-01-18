# templates.py

JOB_TEMPLATES = {
    
    # ==================================================
    # BACKEND ROLES
    # ==================================================
    "backend": {
        "entry": {
            "job_header": "{job_title} at {company}",
            "about_role": [
                "We are looking for a motivated {job_title} to join our backend engineering team at {company}.",
                "You will work closely with senior engineers to build and maintain backend services and APIs.",
                "This role is ideal for candidates eager to grow in server-side development."
            ],
            "experience": "0-2 years of experience in backend development, internships, or academic projects."
        },
        "mid": {
            "job_header": "{job_title} at {company}",
            "about_role": [
                "We are seeking a skilled {job_title} to develop scalable backend systems at {company}.",
                "You will collaborate with frontend and DevOps teams to deliver reliable services.",
                "This role requires ownership of features and strong problem-solving skills."
            ],
            "experience": "2-4 years of professional experience in backend development."
        },
        "senior": {
            "job_header": "{job_title} at {company}",
            "about_role": [
                "We are hiring a Senior {job_title} to lead backend architecture and system design at {company}.",
                "You will mentor engineers and drive technical decisions across backend systems.",
                "This role plays a key part in shaping backend engineering strategy."
            ],
            "experience": "5+ years of experience building production-grade backend systems."
        }
    },

    # ==================================================
    # FRONTEND ROLES
    # ==================================================
    "frontend": {
        "entry": {
            "job_header": "{job_title} at {company}",
            "about_role": [
                "We are looking for a creative {job_title} to help build engaging user interfaces at {company}.",
                "You will collaborate with designers and engineers to implement responsive web experiences.",
                "This role offers hands-on exposure to modern frontend technologies."
            ],
            "experience": "0-2 years of experience in frontend development or UI projects."
        },
        "mid": {
            "job_header": "{job_title} at {company}",
            "about_role": [
                "We are seeking a {job_title} to develop modern, user-friendly web applications at {company}.",
                "You will optimize UI performance and integrate frontend applications with backend APIs.",
                "This role requires strong attention to detail and UX best practices."
            ],
            "experience": "2-4 years of professional frontend development experience."
        },
        "senior": {
            "job_header": "{job_title} at {company}",
            "about_role": [
                "We are hiring a Senior {job_title} to lead frontend architecture and performance optimization at {company}.",
                "You will define UI standards and mentor frontend engineers.",
                "This role plays a critical role in shaping the user experience."
            ],
            "experience": "5+ years of experience building scalable frontend applications."
        }
    },

    # ==================================================
    # FULL STACK ROLES
    # ==================================================
    "fullstack": {
        "entry": {
            "job_header": "{job_title} at {company}",
            "about_role": [
                "We are looking for an enthusiastic {job_title} to work across frontend and backend systems at {company}.",
                "You will assist in building APIs and user interfaces for web applications.",
                "This role is ideal for candidates seeking end-to-end development exposure."
            ],
            "experience": "0–2 years of experience in web development or academic projects."
        },
        "mid": {
            "job_header": "{job_title} at {company}",
            "about_role": [
                "We are seeking a {job_title} to build and maintain full stack applications at {company}.",
                "You will work across frontend, backend, and databases to deliver complete features.",
                "This role requires strong collaboration and system understanding."
            ],
            "experience": "2–4 years of experience as a full stack or web developer."
        },
        "senior": {
            "job_header": "{job_title} at {company}",
            "about_role": [
                "We are hiring a Senior {job_title} to design and lead end-to-end application architecture at {company}.",
                "You will mentor engineers and make architectural decisions across the stack.",
                "This role plays a critical role in system scalability and reliability."
            ],
            "experience": "5+ years of experience in full stack development."
        }
    },

    # ==================================================
    # SOFTWARE ENGINEER (GENERIC)
    # ==================================================
    "software_engineer": {
        "entry": {
            "job_header": "{job_title} at {company}",
            "about_role": [
                "We are looking for a {job_title} to contribute to software development projects at {company}.",
                "You will work on coding, testing, and debugging software components.",
                "This role provides a strong foundation in professional software engineering."
            ],
            "experience": "0–2 years of experience in software development or internships."
        },
        "mid": {
            "job_header": "{job_title} at {company}",
            "about_role": [
                "We are seeking a {job_title} to design and build scalable software systems at {company}.",
                "You will collaborate with cross-functional teams to deliver high-quality solutions.",
                "This role requires solid coding skills and system understanding."
            ],
            "experience": "2–4 years of professional software development experience."
        },
        "senior": {
            "job_header": "{job_title} at {company}",
            "about_role": [
                "We are hiring a Senior {job_title} to lead software design and technical decision-making at {company}.",
                "You will mentor engineers and ensure code quality and system scalability.",
                "This role plays a key role in shaping long-term technical strategy."
            ],
            "experience": "5+ years of experience in software engineering roles."
        }
    },

    # ==================================================
    # DATA ROLES
    # ==================================================
    "data": {
        "entry": {
            "job_header": "{job_title} at {company}",
            "about_role": [
                "We are seeking a detail-oriented {job_title} to support data analysis at {company}.",
                "You will assist in cleaning, analyzing, and reporting on datasets.",
                "This role is ideal for candidates starting a career in data."
            ],
            "experience": "0–2 years of experience in data analysis or academic projects."
        },
        "mid": {
            "job_header": "{job_title} at {company}",
            "about_role": [
                "We are hiring a {job_title} to analyze complex datasets and drive insights at {company}.",
                "You will collaborate with stakeholders to support data-driven decisions.",
                "This role requires strong analytical and communication skills."
            ],
            "experience": "2–4 years of experience in data analytics or data science."
        },
        "senior": {
            "job_header": "{job_title} at {company}",
            "about_role": [
                "We are looking for a Senior {job_title} to lead analytics initiatives and data strategy at {company}.",
                "You will mentor analysts and influence business decisions.",
                "This role plays a key role in shaping data practices."
            ],
            "experience": "5+ years of experience in data roles."
        }
    },

    # ==================================================
    # ML & AI ROLES
    # ==================================================
    "ml": {
        "entry": {
            "job_header": "{job_title} at {company}",
            "about_role": [
                "We are looking for an aspiring {job_title} to support machine learning initiatives at {company}.",
                "You will assist in data preparation, model training, and evaluation.",
                "This role offers exposure to real-world ML systems."
            ],
            "experience": "0–2 years of experience in ML coursework or projects."
        },
        "mid": {
            "job_header": "{job_title} at {company}",
            "about_role": [
                "We are seeking a {job_title} to develop and deploy machine learning models at {company}.",
                "You will collaborate with engineering teams to integrate ML into products.",
                "This role requires strong foundations in ML algorithms."
            ],
            "experience": "2–4 years of experience in machine learning."
        },
        "senior": {
            "job_header": "{job_title} at {company}",
            "about_role": [
                "We are hiring a Senior {job_title} to lead ML system design and optimization at {company}.",
                "You will guide ML strategy and mentor engineers.",
                "This role plays a critical role in production ML systems."
            ],
            "experience": "5+ years of experience building ML systems."
        }
    },

    "ai": {
        "entry": {
            "job_header": "{job_title} at {company}",
            "about_role": [
                "We are seeking an enthusiastic {job_title} to support AI-driven initiatives at {company}.",
                "You will assist in building intelligent systems and experimenting with AI models.",
                "This role provides hands-on experience in applied AI."
            ],
            "experience": "0–2 years of experience in AI-related projects."
        },
        "mid": {
            "job_header": "{job_title} at {company}",
            "about_role": [
                "We are looking for a {job_title} to develop and integrate AI solutions at {company}.",
                "You will work on NLP, deep learning, or generative AI applications.",
                "This role requires strong understanding of modern AI techniques."
            ],
            "experience": "2–4 years of experience in AI or applied ML."
        },
        "senior": {
            "job_header": "{job_title} at {company}",
            "about_role": [
                "We are hiring a Senior {job_title} to lead AI architecture and innovation at {company}.",
                "You will define AI strategy and mentor engineers.",
                "This role shapes the future of AI within the organization."
            ],
            "experience": "5+ years of experience building AI systems."
        }
    }
}
