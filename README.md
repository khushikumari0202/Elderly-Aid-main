bacend - node app.js
frontend - npm run dev

Changes Made 
1. Added location search using Nominatim API
2. Browser based text to speech for blind person
3. Multilanguage speech model for elderly people

Web speech me 3 major parts hai:
1. Browser speech - ye extracted text ko read krta hai browser speech synthesis ki help se.
2. Screen reader - mouse hover event listner bana hai jo text extract krta hai based on their tag type (eg: heading, button, label, para etc).
3. Multi language model - ye model jaise hi language change karenge toh google translate ki help se extracted text ko usme convert kr dega.

Location autocomplete me Google vala integrate nhi kr skte kyunki vo paid tha (free vale ke liye bhi card info daalni padti). Toh alternate tha Nominatim API:
- Isme jab user type krega toh uske based pe suggestions dega aur unko apne ne filter kra hai Indian cities ke liye.
