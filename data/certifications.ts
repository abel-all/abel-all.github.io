import level9 from "@/public/certs/42level9.png"
import level10 from "@/public/certs/42level10.png"
import level11 from "@/public/certs/42level11.png"
import level12 from "@/public/certs/42level12.png"
import level13 from "@/public/certs/42level13.png"
import freeCodeCamp from "@/public/certs/freeCodeCamp.png"

export const certifications = [
    {
        title: "1337",
        certifications: [
            {image: level9, link: "https://www.credly.com/org/42/badge/42-cursus-junior-developer-level-9", title: "Junior Developer - Level 9"},
            {image: level10, link: "https://www.credly.com/org/42/badge/42-cursus-junior-developer-level-10", title: "Junior Developer - Level 10"},
            {image: level11, link: "https://www.credly.com/org/42/badge/42-cursus-junior-developer-level-11", title: "Junior Developer - Level 11"},
            {image: level12, link: "https://www.credly.com/org/42/badge/42-cursus-junior-developer-level-12", title: "Junior Developer - Level 12"},
            {image: level13, link: "https://www.credly.com/org/42/badge/42-cursus-junior-developer-level-13", title: "Developer - Level 13"},
        ]
    },
    {
        title: "FreeCodeCamp",
        certifications: [
            {image: freeCodeCamp, link: "https://www.freecodecamp.org/certification/abel-all/back-end-development-and-apis", title: "BackEnd Development and APIs"},
        ]
    },
]