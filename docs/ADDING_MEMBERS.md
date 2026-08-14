# How to Add / Edit / Remove Members & Faculty using JSON

All member and faculty data for ProgPara Technical Society (PPTS) is stored in clean JSON files inside the `data/` directory.

You do **NOT** need to edit any TypeScript (`.ts` / `.tsx`) files to manage team members or faculty! Simply edit the JSON files, save them, and the website frontend will update automatically.

---

## Data File Locations

1. 📁 **[`data/members.json`](file:///c:/folder/ppts-website/data/members.json)** — General Secretariat, Technical Council, Advisors, Past Council & Alumni
2. 📁 **[`data/clubs.json`](file:///c:/folder/ppts-website/data/clubs.json)** — Individual Club Leads (Presidents), Co-Leads (Vice Presidents), & Club Roster Members
3. 📁 **[`data/faculty.json`](file:///c:/folder/ppts-website/data/faculty.json)** — Faculty Incharges, Mentors, and HOD / Director Advisors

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
  "currentPosition": "",
  "formerPosition": "General Secretary",
  "batchYear": "2024",
  "category": "mentors",
  "badge": "PAST GEN SECRETARY"
}
```

> 💡 **Former Member Batch Tabs**: Any member with a non-empty `formerPosition` is marked as a former member. The frontend automatically reads all `batchYear` values (e.g. `"2023"`, `"2024"`, `"2025"`) from former members in `data/members.json` and dynamically generates a dedicated tab for each batch year!

---

## 2. Managing Club Leads, Co-Leads & Members (`data/clubs.json`)

Open [`data/clubs.json`](file:///c:/folder/ppts-website/data/clubs.json) to edit club leadership (`lead`, `coLead`, `coLead2`) or club members (`members`):

```json
{
  "id": "gnosvia",
  "name": "GNOSVIA",
  "lead": {
    "name": "VANSH GUPTA",
    "role": "GNOSVIA CLUB PRESIDENT",
    "image": "/members/vansh_gupta.jpeg",
    "email": "vanshgupta7776@gmail.com",
    "linkedin": "",
    "github": "",
    "instagram": ""
  },
  "coLead": {
    "name": "SRI SAI SOUMYAJIT",
    "role": "VICE PRESIDENT (GNOSVIA)",
    "image": "/members/SRI_SAI_SOUMYAJIT.png",
    "email": "srisaisoumyajit@gmail.com",
    "linkedin": "https://www.linkedin.com/in/sri-sai-soumyajit-534394382/",
    "github": "https://github.com/srisaisoumyajit-lgtm"
  },
  "members": [
    {
      "name": "NEW MEMBER",
      "role": "Core Member",
      "year": "3rd Year / TE",
      "batchYear": "2027",
      "image": "/members/photo.jpg",
      "badge": "AI RESEARCHER"
    }
  ]
}
```

---

## 3. Managing Faculty & Mentors (`data/faculty.json`)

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
    }
  ]
}
```

---

## 4. Quick Summary Checklist

- **To edit a member, club officer, or faculty**: Modify their details in `data/members.json`, `data/clubs.json`, or `data/faculty.json`.
- **To add a member or club officer**: Append a new JSON block to the appropriate file in `data/`.
- Save the file, and your website frontend will update live!
