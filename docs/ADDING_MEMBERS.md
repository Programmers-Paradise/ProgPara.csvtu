# How to Add / Edit / Remove Members & Faculty using JSON

All member and faculty data for ProgPara Technical Society (PPTS) is stored in clean JSON files inside the `data/` directory.

You do **NOT** need to edit any TypeScript (`.ts` / `.tsx`) files to manage team members or faculty! Simply edit the JSON files, save them, and the website frontend will update automatically.

---

## Data File Locations

1. 📁 **[`data/members.json`](file:///c:/folder/ppts-website/data/members.json)** — General Secretariat, Technical Council, Advisors, Past Council & Alumni
2. 📁 **[`data/clubs.json`](file:///c:/folder/ppts-website/data/clubs.json)** — Individual Club Leads (Presidents), Co-Leads (Vice Presidents), & Club Roster Members
3. 📁 **[`data/events.json`](file:///c:/folder/ppts-website/data/events.json)** — Events Organized Timeline & Live Countdown Timer Configuration
4. 📁 **[`data/gallery.json`](file:///c:/folder/ppts-website/data/gallery.json)** — Event Photos, Hackathons, Blueprints, Workshops, and Expo Case Studies
5. 📁 **[`data/faculty.json`](file:///c:/folder/ppts-website/data/faculty.json)** — Faculty Incharges, Mentors, and HOD / Director Advisors
6. 📁 **[`data/projects.json`](file:///c:/folder/ppts-website/data/projects.json)** — Featured Open Source & Campus Software Projects (e.g. Annie, DsKit)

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
    "email": "vanshgupta7776@gmail.com"
  }
}
```

---

## 3. Managing Events & Live Countdown (`data/events.json`)

Open [`data/events.json`](file:///c:/folder/ppts-website/data/events.json) to edit organized events or configure a live event countdown:

```json
{
  "liveCountdown": {
    "enabled": true,
    "title": "HACK-CSVTU 2026 REGISTRATION",
    "targetDate": "2026-10-15T00:00:00Z",
    "buttonText": "REGISTER FOR HACKATHON",
    "buttonHref": "#contact"
  },
  "timelineEvents": [
    {
      "id": "event-01",
      "refLog": "REF_LOG // 01",
      "tag": "Upcoming Poster",
      "title": "HACK-CSVTU 2026",
      "date": "Dates: Oct 2026",
      "description": "State-level hackathon & system design challenge...",
      "buttonText": "Join_Hackathon",
      "buttonHref": "#contact"
    }
  ]
}
```

> 💡 **Conditional Live Countdown**: Set `"enabled": false` or set `"liveCountdown": null` to hide the live countdown widget. The countdown card will ONLY appear on the website when `enabled` is `true` and a `targetDate` is defined.

---

## 4. Managing Gallery Photos & Events (`data/gallery.json`)

Open [`data/gallery.json`](file:///c:/folder/ppts-website/data/gallery.json) to edit or append event photos and studies.

---

## 5. Managing Faculty & Mentors (`data/faculty.json`)

Open [`data/faculty.json`](file:///c:/folder/ppts-website/data/faculty.json) to edit faculty incharges or additional faculty advisors.

---

## 6. Quick Summary Checklist

- **To edit a member, club officer, event, live countdown, or faculty**: Modify their details in `data/members.json`, `data/clubs.json`, `data/events.json`, `data/gallery.json`, or `data/faculty.json`.
- Save the file, and your website frontend will update live!
