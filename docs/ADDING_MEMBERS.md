# How to Add / Edit / Remove Members & Faculty using JSON

All member and faculty data for ProgPara Technical Society (PPTS) is stored in clean JSON files inside the `data/` directory.

You do **NOT** need to edit any TypeScript (`.ts` / `.tsx`) files to manage team members or faculty! Simply edit the JSON files, save them, and the website frontend will update automatically.

---

## Data File Locations

1. 📁 **[`data/members.json`](file:///c:/folder/ppts-website/data/members.json)** — General Secretariat, Technical Council, Advisors, Past Council & Alumni
2. 📁 **[`data/faculty.json`](file:///c:/folder/ppts-website/data/faculty.json)** — Faculty Incharges, Mentors, and HOD / Director Advisors

---

## 1. Managing Council & Team Members (`data/members.json`)

Open [`data/members.json`](file:///c:/folder/ppts-website/data/members.json) and edit or add objects in the array:

```json
{
  "name": "NEW MEMBER NAME",
  "email": "email@csvtu.ac.in",
  "github": "https://github.com/username",
  "linkedin": "https://www.linkedin.com/in/username/",
  "instagram": "https://www.instagram.com/username/",
  "photoUrl": "/members/photo_name.jpg",
  "currentPosition": "General Secretary",
  "formerPosition": "",
  "batchYear": "2024",
  "category": "secretaries",
  "badge": "GEN SECRETARY"
}
```

---

## 2. Managing Faculty & Mentors (`data/faculty.json`)

Open [`data/faculty.json`](file:///c:/folder/ppts-website/data/faculty.json) to edit faculty incharges or additional faculty advisors:

```json
{
  "facultyMembers": [
    {
      "name": "MR. YUVRAJ GHOLAP",
      "role": "FACULTY INCHARGE",
      "email": "yuvraj.gholap@csvtu.ac.in",
      "image": "https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=400&q=80",
      "linkedin": "#",
      "instagram": "",
      "github": ""
    },
    {
      "name": "DR. RUPALI BAGATE",
      "role": "FACULTY INCHARGE",
      "email": "rupali.bagate@csvtu.ac.in",
      "image": "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=400&q=80",
      "linkedin": "#",
      "instagram": "",
      "github": ""
    }
  ],
  "additionalFaculty": [
    {
      "name": "DR. S.R. DHORE",
      "role": "HOD (COMPUTER SCIENCE)"
    },
    {
      "name": "DR. B.P. PATIL",
      "role": "PATRON & DIRECTOR"
    },
    {
      "name": "PROF. J.B. JAWALE",
      "role": "TECHNICAL ADVISOR"
    }
  ]
}
```

---

## 3. Quick Summary Checklist

- **To edit a member or faculty**: Modify their details in `data/members.json` or `data/faculty.json`.
- **To add a member or faculty**: Append a new JSON block to the array in `data/members.json` or `data/faculty.json`.
- **To remove a member or faculty**: Delete their `{ ... }` object from `data/members.json` or `data/faculty.json`.
- Save the file, and your website frontend will update live!
