# How to Add / Edit / Remove Members using JSON (`data/members.json`)

All member information for ProgPara Technical Society (PPTS) is stored in a clean, human-readable JSON file located at [`data/members.json`](file:///c:/folder/ppts-website/data/members.json).

You do **NOT** need to edit any TypeScript (`.ts` / `.tsx`) files to manage members! Simply edit `data/members.json`, save the file, and the website frontend updates automatically.

---

## Member File Location

📁 **[`data/members.json`](file:///c:/folder/ppts-website/data/members.json)**

---

## 1. Adding a New Member

Open [`data/members.json`](file:///c:/folder/ppts-website/data/members.json) and add a new JSON object to the array:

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

## 2. Field Explanations

| Field | Example Value | Description |
| :--- | :--- | :--- |
| `name` | `"Doorvi Sahu"` | Full Name of the member |
| `email` | `"gs_ppts@csvtu.ac.in"` | Contact Email |
| `github` | `"https://github.com/..."` | GitHub profile URL (or username) |
| `linkedin` | `"https://www.linkedin.com/in/..."` | LinkedIn profile URL |
| `instagram` | `"https://www.instagram.com/..."` | Instagram profile URL (optional) |
| `photoUrl` | `"/members/photo_name.jpg"` | Photo path in `public/members/` or Google Drive URL |
| `currentPosition` | `"Event Secretary"`, `"Advisor"` | Current active role in PPTS |
| `formerPosition` | `"Vice-President - Gnosvia"` | Past position held (if applicable) |
| `batchYear` | `"2024"` | Graduation/Batch year (`"2023"`, `"2024"`, `"2025"`, `"2026"`, `"2027"`) |
| `category` | `"secretaries"` | `"secretaries"`, `"leads"`, or `"mentors"` |
| `badge` | `"EVENT SECRETARY"` | Badge label displayed on the member card |
| `imagePosition` | `"center 20%"` | *(Optional)* Image crop focus e.g. `"center top"`, `"center 20%"` |
| `imageScale` | `1.1` | *(Optional)* Zoom multiplier e.g. `1.1`, `1.2` |

---

## 3. How Automatic Tab Placement Works

- **Current Council Tab (`#team`)**:
  Members with an active `currentPosition` (like `"General Secretary"`, `"Technical SECRETARY"`, `"Advisor"`, `"Event Secretary"`) automatically appear in the **Current Council** tab.
- **Past Council Tab (`#team`)**:
  Members with a `formerPosition` (like `"Former Head of Technical Council"`, `"Former President"`) automatically appear in the **Past Council & Alumni** tab.
- **Club Leaders (`#clubs`)**:
  Members with positions containing `"president"` or `"vice president"` appear under their respective Club cards.

---

## 4. Editing or Removing a Member

- **To edit info**: Change any field value inside [`data/members.json`](file:///c:/folder/ppts-website/data/members.json) (e.g. update `linkedin` or `currentPosition`).
- **To remove a member**: Delete their JSON object `{ ... }` from [`data/members.json`](file:///c:/folder/ppts-website/data/members.json).
